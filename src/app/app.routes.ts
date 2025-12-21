import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },
    {
        path: 'brainstorming',
        loadComponent: () => import('./pages/brainstorming/brainstorming.component').then(m => m.BrainstormingComponent)
    },
    {
        path: 'delivery',
        loadComponent: () => import('./pages/delivery/delivery.component').then(m => m.DeliveryComponent)
    },
    {
        path: 'delivery-metrics',
        loadComponent: () => import('./pages/delivery-metrics/delivery-metrics.component').then(m => m.DeliveryMetricsComponent)
    },
    {
        path: 'kanban',
        loadComponent: () => import('./pages/kanban/kanban.component').then(m => m.KanbanComponent)
    },
    {
        path: 'workload',
        loadComponent: () => import('./pages/workload/workload.component').then(m => m.WorkloadComponent)
    }
];
