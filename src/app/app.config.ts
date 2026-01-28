import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { LucideAngularModule, LayoutDashboard, Target, Wallet, Settings, Flame, BarChart2, Check, Trophy, Trash2, Plus, TrendingUp, TrendingDown, History, DollarSign, ArrowUpRight, ArrowDownRight, Calendar } from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(LucideAngularModule.pick({
      LayoutDashboard, Target, Wallet, Settings, Flame, BarChart2,
      Check, Trophy, Trash2, Plus, TrendingUp, TrendingDown, History,
      DollarSign, ArrowUpRight, ArrowDownRight, Calendar
    }))
  ]
};
