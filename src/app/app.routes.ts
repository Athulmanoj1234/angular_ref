import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => { return import('./component/home/home').then(m => m.Home) }
    },
    {
        path: 'todos',
        loadComponent: () => { return import('./todo/todo').then(m => m.Todo) }
    },
    {
        path: 'product/:id',
        loadComponent: () => { return import('./component/product/product').then(m => m.Product) }
    }
];
