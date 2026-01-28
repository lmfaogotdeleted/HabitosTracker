import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { HabitService } from './habit.service';

export interface Motivation {
    id: string;
    title: string;
    targetDays: number;
    achieved: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class MotivationService {
    private habitService = inject(HabitService);

    motivations = signal<Motivation[]>([]);

    constructor() {
        const saved = localStorage.getItem('motivations-data');
        if (saved) {
            this.motivations.set(JSON.parse(saved));
        }

        effect(() => {
            localStorage.setItem('motivations-data', JSON.stringify(this.motivations()));
        });

        // Check for achievements
        effect(() => {
            const streak = this.habitService.stats().streak;
            this.motivations.update(current => {
                return current.map(m => {
                    if (!m.achieved && streak >= m.targetDays) {
                        return { ...m, achieved: true };
                    }
                    return m;
                });
            });
        }, { allowSignalWrites: true });
    }

    addMotivation(title: string, targetDays: number) {
        this.motivations.update(current => [
            ...current,
            { id: crypto.randomUUID(), title, targetDays, achieved: false }
        ]);
    }

    removeMotivation(id: string) {
        this.motivations.update(current => current.filter(m => m.id !== id));
    }
}
