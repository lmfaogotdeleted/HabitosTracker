import { Injectable, signal, computed, effect } from '@angular/core';

export interface Transaction {
    id: string;
    amount: number;
    type: 'income' | 'expense';
    concept: string;
    date: string;
}

@Injectable({
    providedIn: 'root'
})
export class FinanceService {
    transactions = signal<Transaction[]>([]);

    balance = computed(() => {
        return this.transactions().reduce((acc, t) => {
            return t.type === 'income' ? acc + t.amount : acc - t.amount;
        }, 0);
    });

    income = computed(() => {
        // Filter for current month could be added here
        return this.transactions()
            .filter(t => t.type === 'income')
            .reduce((acc, t) => acc + t.amount, 0);
    });

    expenses = computed(() => {
        return this.transactions()
            .filter(t => t.type === 'expense')
            .reduce((acc, t) => acc + t.amount, 0);
    });

    constructor() {
        const saved = localStorage.getItem('finance-data');
        if (saved) {
            this.transactions.set(JSON.parse(saved));
        }

        effect(() => {
            localStorage.setItem('finance-data', JSON.stringify(this.transactions()));
        });
    }

    addTransaction(amount: number, type: 'income' | 'expense', concept: string) {
        const newTx: Transaction = {
            id: crypto.randomUUID(),
            amount,
            type,
            concept,
            date: new Date().toISOString()
        };
        this.transactions.update(prev => [newTx, ...prev]);
    }
}
