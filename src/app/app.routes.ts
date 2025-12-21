import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },
    {
        path: 'brainstorming',
        loadComponent: () => import('./features/brainstorming/brainstorming.component').then(m => m.BrainstormingComponent)
    },
    {
        path: 'delivery-metrics',
        loadComponent: () => import('./features/delivery-metrics/delivery-metrics.component').then(m => m.DeliveryMetricsComponent)
    },
    {
        path: 'kanban',
        loadComponent: () => import('./features/kanban/kanban.component').then(m => m.KanbanComponent)
    },
    {
        path: 'workload',
        loadComponent: () => import('./features/workload/workload.component').then(m => m.WorkloadComponent)
    }
];

