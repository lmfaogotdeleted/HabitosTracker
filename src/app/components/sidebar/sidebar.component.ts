import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RouterModule],
  template: `
    <aside class="h-screen w-64 bg-black/20 backdrop-blur-2xl border-r border-white/5 flex flex-col p-6 fixed left-0 top-0 z-50">
      <!-- Brand -->
      <div class="flex items-center gap-3 mb-10">
        <div class="p-2 bg-blue-500 rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.5)]">
          <lucide-icon name="layout-dashboard" class="w-6 h-6 text-white"></lucide-icon>
        </div>
        <h1 class="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          Habit<span class="text-blue-400">Tracker</span>.
        </h1>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 space-y-2">
        <div class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-2">Menu</div>
        
        <a routerLink="/dashboard" routerLinkActive="bg-blue-600/10 text-blue-400 border-blue-500/20" 
           class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all font-medium border border-transparent">
            <lucide-icon name="bar-chart-2" class="w-5 h-5"></lucide-icon>
            Dashboard
        </a>
        <a routerLink="/objectives" routerLinkActive="bg-blue-600/10 text-blue-400 border-blue-500/20"
           class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all font-medium border border-transparent">
             <lucide-icon name="target" class="w-5 h-5"></lucide-icon>
            Objetivos
        </a>
        <a routerLink="/finance" routerLinkActive="bg-blue-600/10 text-blue-400 border-blue-500/20"
           class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all font-medium border border-transparent">
             <lucide-icon name="wallet" class="w-5 h-5"></lucide-icon>
            Finanzas
        </a>
        <a routerLink="/settings" routerLinkActive="bg-blue-600/10 text-blue-400 border-blue-500/20"
           class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all font-medium border border-transparent">
             <lucide-icon name="settings" class="w-5 h-5"></lucide-icon>
            Ajustes
        </a>
      </nav>

      <!-- Stats Card -->
      <div class="glass-panel p-4 mt-auto border border-white/10 bg-white/5">
         <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Tu Progreso</div>
         
         <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
                <lucide-icon name="flame" [class]="habitService.stats().streak > 0 ? 'text-orange-500 w-4 h-4' : 'text-gray-600 w-4 h-4'"></lucide-icon>
                <span class="text-sm font-medium text-gray-300">Racha</span>
            </div>
            <span class="text-sm font-bold text-white">{{ habitService.stats().streak }} días</span>
         </div>
         
         <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
                <div class="w-4 h-4 rounded-full border border-green-500/50 flex items-center justify-center">
                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                <span class="text-sm font-medium text-gray-300">Perfectos</span>
            </div>
            <span class="text-sm font-bold text-white">{{ habitService.stats().totalPerfectDays }}</span>
         </div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  habitService = inject(HabitService);
}
