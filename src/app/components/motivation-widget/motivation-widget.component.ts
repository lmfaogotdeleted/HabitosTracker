import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { MotivationService } from '../../services/motivation.service';
import { HabitService } from '../../services/habit.service';

@Component({
    selector: 'app-motivation-widget',
    standalone: true,
    imports: [CommonModule, FormsModule, LucideAngularModule],
    template: `
     <div class="h-full flex flex-col">
        <!-- Add Form -->
        <div class="flex gap-2 mb-6">
            <input type="text" [(ngModel)]="newTitle" placeholder="Meta" class="glass-input flex-[2]">
            <input type="number" [(ngModel)]="newTarget" placeholder="Días" class="glass-input flex-1">
            <button (click)="add()" class="glass-button bg-blue-500/20 hover:bg-blue-500/40 p-2 flex items-center justify-center">
                <lucide-icon name="plus" class="w-5 h-5"></lucide-icon>
            </button>
        </div>

        <!-- List -->
        <div class="flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar max-h-[400px]">
            <div *ngFor="let m of motivationService.motivations()" 
                 class="p-4 rounded-xl border transition-all relative overflow-hidden"
                 [ngClass]="m.achieved ? 'bg-yellow-500/10 border-yellow-500/50' : 'bg-white/5 border-white/10'"
            >
                <!-- Progress Background -->
                <div *ngIf="!m.achieved" 
                     class="absolute top-0 left-0 h-full bg-blue-500/10 transition-all duration-500"
                     [style.width.%]="getProgress(m.targetDays)">
                </div>

                <div class="relative z-10 flex justify-between items-start">
                   <div>
                       <h3 class="font-bold text-lg flex items-center gap-2" [ngClass]="m.achieved ? 'text-yellow-200' : 'text-white'">
                           {{ m.title }}
                           <lucide-icon *ngIf="m.achieved" name="trophy" class="w-5 h-5 text-yellow-400"></lucide-icon>
                       </h3>
                       <p class="text-sm text-gray-400">
                           {{ m.achieved ? '¡Objetivo Completado!' : habitService.stats().streak + ' / ' + m.targetDays + ' días seguidos' }}
                       </p>
                   </div>
                   <button (click)="motivationService.removeMotivation(m.id)" class="text-gray-500 hover:text-red-400 transition-colors">
                       <lucide-icon name="trash-2" class="w-4 h-4"></lucide-icon>
                   </button>
               </div>
               
               <!-- Progress Bar -->
               <div *ngIf="!m.achieved" class="mt-3 h-1.5 w-full bg-gray-700 rounded-full overflow-hidden relative z-10">
                    <div class="h-full bg-blue-500" [style.width.%]="getProgress(m.targetDays)"></div>
               </div>
            </div>
            
            <p *ngIf="motivationService.motivations().length === 0" class="text-center text-gray-500 italic mt-4">
                Añade una meta para empezar...
            </p>
        </div>
     </div>
  `
})
export class MotivationWidgetComponent {
    motivationService = inject(MotivationService);
    habitService = inject(HabitService);

    newTitle = '';
    newTarget: number | null = null;

    add() {
        if (this.newTitle && this.newTarget) {
            this.motivationService.addMotivation(this.newTitle, this.newTarget);
            this.newTitle = '';
            this.newTarget = null;
        }
    }

    getProgress(target: number): number {
        return Math.min(100, (this.habitService.stats().streak / target) * 100);
    }
}
