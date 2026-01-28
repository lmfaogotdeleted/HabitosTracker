import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ObjectivesComponent } from './pages/objectives/objectives.component';
import { FinanceComponent } from './pages/finance/finance.component';
import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'objectives', component: ObjectivesComponent },
    { path: 'finance', component: FinanceComponent },
    { path: 'settings', component: SettingsComponent },
    { path: '**', redirectTo: 'dashboard' }
];
