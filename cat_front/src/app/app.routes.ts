import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/cats', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register.component').then(m => m.RegisterComponent) },
  {
    path: 'cats',
    loadComponent: () => import('./features/cats/cat-list.component').then(m => m.CatListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'cats/new',
    loadComponent: () => import('./features/cats/cat-form.component').then(m => m.CatFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'cats/edit/:id',
    loadComponent: () => import('./features/cats/cat-form.component').then(m => m.CatFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'chat',
    loadComponent: () => import('./features/chat/chat.component').then(m => m.ChatComponent),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/cats' }
];