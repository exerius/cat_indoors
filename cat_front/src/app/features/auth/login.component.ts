import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <h2>Вход</h2>
      @if (error) {
        <div class="error">{{ error }}</div>
      }
      <input [(ngModel)]="username" placeholder="Username" />
      <input [(ngModel)]="password" type="password" placeholder="Password" />
      <button (click)="onSubmit()">Войти</button>
      <p>Нет аккаунта? <a routerLink="/register">Регистрация</a></p>
    </div>
  `,
  styles: [`.auth-container { display: flex; flex-direction: column; max-width: 300px; margin: 50px auto; } input, button { margin-bottom: 10px; padding: 8px; } .error { color: red; }`]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  error = '';

  onSubmit() {
    this.error = '';
    this.authService.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/cats']),
      error: (err) => this.error = err.error?.detail || 'Ошибка входа'
    });
  }
}