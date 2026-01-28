import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MotivationWidgetComponent } from '../../components/motivation-widget/motivation-widget.component';
import { LucideAngularModule } from 'lucide-angular';

@Component({
    selector: 'app-objectives',
    standalone: true,
    imports: [CommonModule, MotivationWidgetComponent, LucideAngularModule],
    template: `
    <div class="h-full flex flex-col">
        <h2 class="text-3xl font-bold text-white mb-6">Objetivos y Motivación</h2>
        <div class="glass-panel p-6 flex-1">
             <div class="flex items-center gap-3 mb-6">
                <div class="p-2 bg-purple-500/10 rounded-lg">
                    <lucide-icon name="target" class="w-6 h-6 text-purple-500"></lucide-icon>
                </div>
                <h3 class="text-xl font-bold text-white">Mis Metas Personales</h3>
            </div>
            <app-motivation-widget></app-motivation-widget>
        </div>
    </div>
  `
})
export class ObjectivesComponent { }
