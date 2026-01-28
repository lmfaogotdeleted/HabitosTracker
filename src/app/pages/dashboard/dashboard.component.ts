import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { HabitListComponent } from '../../components/habit-list/habit-list.component';
import { MotivationWidgetComponent } from '../../components/motivation-widget/motivation-widget.component';
import { FinanceWidgetComponent } from '../../components/finance-widget/finance-widget.component';
import { KpiCardComponent } from '../../components/kpi-card/kpi-card.component';
import { FinanceService } from '../../services/finance.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        LucideAngularModule,
        HabitListComponent,
        MotivationWidgetComponent,
        FinanceWidgetComponent,
        KpiCardComponent
    ],
    template: `
    <div class="h-full flex flex-col">
        <!-- Header Area -->
        <div class="flex justify-between items-end mb-8 shrink-0">
            <div>
               <h2 class="text-3xl font-bold text-white">Dashboard</h2>
               <p class="text-gray-400 mt-1">Bienvenido de nuevo, Javi</p>
            </div>
            <div class="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <lucide-icon name="calendar" class="w-4 h-4 text-gray-400"></lucide-icon>
                <span class="text-sm font-medium text-gray-300">
                    {{ today | date:'fullDate' }}
                </span>
            </div>
        </div>

        <!-- Dashboard Grid -->
        <div class="grid grid-cols-12 gap-6 flex-1 min-h-0">
            
            <!-- COL 1: HABITS (Main Focus) -->
            <div class="col-span-12 lg:col-span-5 flex flex-col gap-6 h-full overflow-hidden">
                <div class="glass-panel p-6 flex-1 flex flex-col overflow-hidden">
                    <div class="flex justify-between items-center mb-6 shrink-0">
                        <h3 class="text-xl font-bold text-white">Hábitos Diarios</h3>
                    </div>
                    <app-habit-list class="flex-1 min-h-0"></app-habit-list>
                </div>
            </div>

            <!-- COL 2: FINANCE & MOTIVATION -->
            <div class="col-span-12 lg:col-span-7 flex flex-col gap-6 h-full overflow-hidden">
                
                <!-- Finance KPIs Row -->
                <div class="grid grid-cols-3 gap-4 shrink-0">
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

                <!-- Finance Detail -->
                <div class="glass-panel p-6 shrink-0">
                     <div class="flex justify-between items-center mb-6">
                        <div class="flex items-center gap-3">
                            <div class="p-2 bg-yellow-500/10 rounded-lg">
                                <lucide-icon name="wallet" class="w-5 h-5 text-yellow-500"></lucide-icon>
                            </div>
                            <h3 class="text-lg font-bold text-white">Transacciones</h3>
                        </div>
                    </div>
                    <app-finance-widget></app-finance-widget>
                </div>

                <!-- Motivation Widget -->
                 <div class="glass-panel p-6 flex-1 flex flex-col min-h-0 overflow-hidden">
                    <div class="flex justify-between items-center mb-6 shrink-0">
                         <div class="flex items-center gap-3">
                            <div class="p-2 bg-purple-500/10 rounded-lg">
                                <lucide-icon name="target" class="w-5 h-5 text-purple-500"></lucide-icon>
                            </div>
                            <h3 class="text-lg font-bold text-white">Próximos Objetivos</h3>
                        </div>
                    </div>
                    <app-motivation-widget class="flex-1 min-h-0"></app-motivation-widget>
                </div>
            </div>
        </div>
    </div>
  `
})
export class DashboardComponent {
    financeService = inject(FinanceService);
    today = new Date();
}
