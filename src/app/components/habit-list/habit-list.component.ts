import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-habit-list',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="h-full flex flex-col">
       <!-- Progress -->
       <div class="mb-6">
        <div class="flex justify-between items-end mb-2">
            <span class="text-sm text-gray-400 font-medium">Progreso Diario</span>
            <span class="text-sm text-blue-400 font-bold">{{ habitService.progress() }}%</span>
        </div>
        <div class="w-full h-2 bg-gray-700/50 rounded-full overflow-hidden">
             <div 
                class="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                [style.width.%]="habitService.progress()"
             ></div>
        </div>
      </div>

      <!-- List -->
      <div class="flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar">
        <div *ngFor="let habit of habitService.habits()" 
             (click)="habitService.toggleHabit(habit.id)"
             class="flex items-center justify-between p-4 rounded-xl transition-all duration-300 cursor-pointer group"
             [ngClass]="habit.completed ? 'bg-green-500/20 border border-green-500/30' : 'bg-white/5 border border-white/10 hover:bg-white/10'"
        >
            <span class="font-medium text-lg transition-colors"
                  [ngClass]="habit.completed ? 'text-green-100 line-through decoration-green-500/50' : 'text-gray-100'">
                {{ habit.name }}
            </span>

            <div class="w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300"
                 [ngClass]="habit.completed ? 'bg-green-500 border-green-500 scale-110 shadow-[0_0_15px_rgba(34,197,94,0.6)]' : 'border-gray-500/50 group-hover:border-blue-400'">
                 <lucide-icon *ngIf="habit.completed" name="check" class="w-5 h-5 text-white" strokeWidth="3"></lucide-icon>
            </div>
        </div>
      </div>
    </div>
  `
})
export class HabitListComponent {
  habitService = inject(HabitService);
}
