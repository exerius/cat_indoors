import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <h2>Регистрация</h2>
      @if (error) {
        <div class="error">{{ error }}</div>
      }
      <input [(ngModel)]="username" placeholder="Username" />
      <input [(ngModel)]="password" type="password" placeholder="Password" />
      <input [(ngModel)]="passwordConfirm" type="password" placeholder="Confirm Password" />
      <button (click)="onSubmit()">Зарегистрироваться</button>
      <p>Уже есть аккаунт? <a routerLink="/login">Войти</a></p>
    </div>
  `,
  styles: [`.auth-container { display: flex; flex-direction: column; max-width: 300px; margin: 50px auto; } input, button { margin-bottom: 10px; padding: 8px; } .error { color: red; }`]
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  passwordConfirm = '';
  error = '';

  onSubmit() {
    this.error = '';
    this.authService.register(this.username, this.password, this.passwordConfirm).subscribe({
      next: () => this.router.navigate(['/cats']),
      error: (err) => {
        if (err.error?.password_confirm) {
          this.error = err.error.password_confirm[0];
        } else if (err.error?.username) {
          this.error = err.error.username[0];
        } else {
          this.error = 'Ошибка регистрации';
        }
      }
    });
  }
}