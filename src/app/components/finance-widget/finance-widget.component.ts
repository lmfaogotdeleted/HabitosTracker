import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { FinanceService } from '../../services/finance.service';

@Component({
    selector: 'app-finance-widget',
    standalone: true,
    imports: [CommonModule, FormsModule, LucideAngularModule],
    template: `
    <div>
      <!-- Add Form -->
      <form (submit)="add($event)" class="mb-6 p-4 bg-white/5 rounded-xl border border-white/5">
         <div class="flex gap-2 mb-3">
             <button type="button" (click)="type = 'income'" 
                class="flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition-all border"
                [ngClass]="type === 'income' ? 'bg-green-500/20 text-green-400 border-green-500/40' : 'bg-transparent text-gray-500 hover:text-gray-300 border-transparent'">
                 <lucide-icon name="trending-up" class="w-4 h-4"></lucide-icon> Ingreso
             </button>
             <button type="button" (click)="type = 'expense'"
                class="flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition-all border"
                [ngClass]="type === 'expense' ? 'bg-red-500/20 text-red-400 border-red-500/40' : 'bg-transparent text-gray-500 hover:text-gray-300 border-transparent'">
                 <lucide-icon name="trending-down" class="w-4 h-4"></lucide-icon> Gasto
             </button>
         </div>
         
         <div class="space-y-3">
             <input type="text" [(ngModel)]="concept" name="concept" placeholder="Concepto" class="glass-input w-full">
             <div class="flex gap-2">
                 <input type="number" [(ngModel)]="amount" name="amount" placeholder="0.00" step="0.01" class="glass-input flex-1">
                 <button type="submit" class="glass-button bg-white/10 hover:bg-white/20">Añadir</button>
             </div>
         </div>
      </form>

      <!-- History -->
      <div>
          <h3 class="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2">
              <lucide-icon name="history" class="w-4 h-4"></lucide-icon> Historial Reciente
          </h3>
          <div class="space-y-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
              <div *ngFor="let t of financeService.transactions().slice(0, 5)" 
                   class="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                  <div>
                      <p class="font-medium text-white">{{ t.concept }}</p>
                      <p class="text-xs text-gray-500">{{ t.date | date:'shortDate' }}</p>
                  </div>
                  <span class="font-bold" [ngClass]="t.type === 'income' ? 'text-green-400' : 'text-red-400'">
                      {{ t.type === 'income' ? '+' : '-' }} {{ t.amount | currency:'EUR' }}
                  </span>
              </div>
              <p *ngIf="financeService.transactions().length === 0" class="text-center text-gray-500 italic py-2">
                  No hay movimientos
              </p>
          </div>
      </div>
    </div>
  `
})
export class FinanceWidgetComponent {
    financeService = inject(FinanceService);

    amount: number | null = null;
    concept = '';
    type: 'income' | 'expense' = 'expense';

    add(e: Event) {
        e.preventDefault();
        if (this.amount && this.concept) {
            this.financeService.addTransaction(this.amount, this.type, this.concept);
            this.amount = null;
            this.concept = '';
        }
    }
}
