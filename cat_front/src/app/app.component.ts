import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar">
      <div class="links">
        <a routerLink="/cats">Коты</a>
        @if (authService.isAuthenticated()) {
          <a routerLink="/chat">Чат</a>
        }
      </div>
      <div class="auth">
        @if (authService.isAuthenticated()) {
          <span>Привет, {{ authService.currentUser()?.username }}</span>
          <button (click)="authService.logout()">Выйти</button>
        } @else {
          <a routerLink="/login">Войти</a>
          <a routerLink="/register">Регистрация</a>
        }
      </div>
    </nav>
    <main>
      <router-outlet />
    </main>
  `,
  styles: [`
    .navbar { display: flex; justify-content: space-between; padding: 15px; background: #333; color: white; align-items: center; }
    .links, .auth { display: flex; gap: 15px; align-items: center; }
    a { color: white; text-decoration: none; cursor: pointer; }
    a:hover { text-decoration: underline; }
    button { padding: 5px 10px; cursor: pointer; }
  `]
})
export class AppComponent {
  authService = inject(AuthService);
}