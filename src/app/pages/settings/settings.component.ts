import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
    selector: 'app-settings',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="h-full flex flex-col">
        <h2 class="text-3xl font-bold text-white mb-6">Ajustes</h2>
        <div class="glass-panel p-12 flex flex-col items-center justify-center text-center opacity-70">
            <div class="p-4 bg-white/5 rounded-full mb-4">
                <lucide-icon name="settings" class="w-12 h-12 text-gray-400"></lucide-icon>
            </div>
            <h3 class="text-xl font-bold text-white">Próximamente</h3>
            <p class="text-gray-400">Aquí podrás configurar tu perfil y preferencias.</p>
        </div>
    </div>
  `
})
export class SettingsComponent { }
