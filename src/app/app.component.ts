import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        RouterOutlet,
        SidebarComponent
    ],
    template: `
    <div class="flex h-screen w-full bg-[#0f172a] overflow-hidden">
      
      <!-- 1. Sidebar (Fixed Left) -->
      <app-sidebar></app-sidebar>

      <!-- 2. Main Content (Scrollable Area) -->
      <main class="flex-1 ml-64 p-8 overflow-y-auto custom-scrollbar relative">
        <!-- Background Gradients -->
        <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
             <div class="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>
             <div class="absolute bottom-[-20%] left-[10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]"></div>
        </div>

        <div class="relative z-10 max-w-[1600px] mx-auto h-full">
            <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
    styles: [`
    :host {
      display: block;
      height: 100vh;
    }
  `]
})
export class AppComponent {
    today = new Date();
}
