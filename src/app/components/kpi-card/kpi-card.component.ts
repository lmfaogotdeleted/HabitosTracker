import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-kpi-card',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="glass-panel p-5 relative overflow-hidden group h-full">
        <!-- Icon Placeholder (injected via content projection or just handled by parent for simplicity, here simple styling) -->
        <div class="absolute top-0 right-0 p-3 rounded-bl-2xl opacity-20 group-hover:opacity-30 transition-opacity" [ngClass]="colorClass">
            <ng-content></ng-content>
        </div>
        
        <p class="text-sm text-gray-400 font-medium uppercase tracking-wider">{{ title }}</p>
        <h4 class="text-2xl font-bold text-white mt-1 mb-2">
            {{ amount | currency:'EUR':'symbol':'1.2-2' }}
        </h4>
        <span class="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-400 border border-white/5">
            {{ trend }}
        </span>
    </div>
  `
})
export class KpiCardComponent {
    @Input() title = '';
    @Input() amount = 0;
    @Input() trend = '';
    @Input() colorClass = 'bg-blue-500';
}
