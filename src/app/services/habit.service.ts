import { Injectable, signal, computed, effect } from '@angular/core';

export interface Habit {
    id: string;
    name: string;
    completed: boolean;
}

export interface HabitStats {
    streak: number;
    bestStreak: number;
    totalPerfectDays: number;
    history: Record<string, boolean>; // 'YYYY-MM-DD': true/false
}

const DEFAULT_HABITS: Habit[] = [
    { id: 'h1', name: 'Levantarse a las 6am', completed: false },
    { id: 'h2', name: 'Desayuno', completed: false },
    { id: 'h3', name: 'Gym', completed: false },
    { id: 'h4', name: 'Estudio', completed: false },
    { id: 'h5', name: 'Comida', completed: false },
    { id: 'h6', name: 'No saltarse clases', completed: false },
    { id: 'h7', name: 'Cena', completed: false },
];

@Injectable({
    providedIn: 'root'
})
export class HabitService {
    habits = signal<Habit[]>(DEFAULT_HABITS);
    stats = signal<HabitStats>({ streak: 0, bestStreak: 0, totalPerfectDays: 0, history: {} });

    progress = computed(() => {
        const total = this.habits().length;
        const completed = this.habits().filter(h => h.completed).length;
        return total === 0 ? 0 : Math.round((completed / total) * 100);
    });

    constructor() {
        this.loadFromStorage();

        // Save effects
        effect(() => {
            localStorage.setItem('habits-data', JSON.stringify({
                date: new Date().toISOString().split('T')[0],
                items: this.habits()
            }));
        });

        effect(() => {
            localStorage.setItem('habits-stats', JSON.stringify(this.stats()));
        });
    }

    toggleHabit(id: string) {
        this.habits.update(current =>
            current.map(h => h.id === id ? { ...h, completed: !h.completed } : h)
        );
        this.checkPerfectDay();
    }

    private checkPerfectDay() {
        const allCompleted = this.habits().every(h => h.completed);
        const today = new Date().toISOString().split('T')[0];

        this.stats.update(current => {
            const wasPerfect = current.history[today];

            if (allCompleted && !wasPerfect) {
                // New perfect day!
                const newHistory = { ...current.history, [today]: true };
                const newStreak = this.calculateStreak(newHistory);
                return {
                    ...current,
                    history: newHistory,
                    streak: newStreak,
                    bestStreak: Math.max(newStreak, current.bestStreak),
                    totalPerfectDays: Object.values(newHistory).filter(Boolean).length
                };
            } else if (!allCompleted && wasPerfect) {
                // Lost perfect day
                const newHistory = { ...current.history };
                delete newHistory[today];
                return {
                    ...current,
                    history: newHistory,
                    streak: this.calculateStreak(newHistory),
                    // totalPerfectDays recalc
                    totalPerfectDays: Object.values(newHistory).filter(Boolean).length
                };
            }
            return current;
        });
    }

    private calculateStreak(history: Record<string, boolean>): number {
        let streak = 0;
        const today = new Date();
        // Check today and backwards
        let checkDate = today;

        // If today is completed, start from today, else start from yesterday
        const todayStr = checkDate.toISOString().split('T')[0];
        if (history[todayStr]) {
            streak++;
        }

        // Go back
        while (true) {
            checkDate.setDate(checkDate.getDate() - 1);
            const dateStr = checkDate.toISOString().split('T')[0];
            if (history[dateStr]) {
                streak++;
            } else {
                break;
            }
        }
        return streak;
    }

    private loadFromStorage() {
        const savedData = localStorage.getItem('habits-data');
        const savedStats = localStorage.getItem('habits-stats');

        if (savedData) {
            const parsed = JSON.parse(savedData);
            const today = new Date().toISOString().split('T')[0];

            if (parsed.date !== today) {
                // Reset day
                this.habits.set(DEFAULT_HABITS.map(h => ({ ...h, completed: false })));
            } else {
                this.habits.set(parsed.items);
            }
        }

        if (savedStats) {
            this.stats.set(JSON.parse(savedStats));
        }
    }
}
