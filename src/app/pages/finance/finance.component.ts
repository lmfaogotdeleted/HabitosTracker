import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceWidgetComponent } from '../../components/finance-widget/finance-widget.component';
import { KpiCardComponent } from '../../components/kpi-card/kpi-card.component';
import { FinanceService } from '../../services/finance.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
    selector: 'app-finance',
    standalone: true,
    imports: [CommonModule, FinanceWidgetComponent, KpiCardComponent, LucideAngularModule],
    template: `
    <div class="h-full flex flex-col gap-6">
        <h2 class="text-3xl font-bold text-white">Finanzas Personales</h2>
        
         <!-- KPIs -->
        <div class="grid grid-cols-3 gap-6">
             <app-kpi-card 
                title="Balance Total" 
                [amount]="financeService.balance()" 
                trend="+2.5%"
                colorClass="bg-blue-500">
                <lucide-icon name="dollar-sign" class="w-5 h-5 text-white"></lucide-icon>
            </app-kpi-card>
            
            <app-kpi-card 
                title="Ingresos" 
                [amount]="financeService.income()" 
                trend="Mes actual"
                colorClass="bg-green-500">
                <lucide-icon name="arrow-up-right" class="w-5 h-5 text-white"></lucide-icon>
            </app-kpi-card>

            <app-kpi-card 
                title="Gastos" 
                [amount]="financeService.expenses()" 
                trend="Mes actual"
                colorClass="bg-red-500">
                <lucide-icon name="arrow-down-right" class="w-5 h-5 text-white"></lucide-icon>
            </app-kpi-card>
        </div>

        <div class="glass-panel p-6 flex-1">
             <div class="flex items-center gap-3 mb-6">
                <div class="p-2 bg-yellow-500/10 rounded-lg">
                    <lucide-icon name="wallet" class="w-6 h-6 text-yellow-500"></lucide-icon>
                </div>
                <h3 class="text-xl font-bold text-white">Gestión de Transacciones</h3>
            </div>
            <app-finance-widget></app-finance-widget>
        </div>
    </div>
  `
})
export class FinanceComponent {
    financeService = inject(FinanceService);
}
