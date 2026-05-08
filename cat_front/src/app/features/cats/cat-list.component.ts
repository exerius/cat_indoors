import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CatService } from '../../core/services/cat.service';
import { Cat, HairTypeLabels } from '../../shared/models/interfaces';

@Component({
  selector: 'app-cat-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <div class="header">
        <h2>Мои Коты</h2>
        <button routerLink="/cats/new">Добавить кота</button>
      </div>
      
      @if (cats().length === 0) {
        <p>У вас еще нет котов.</p>
      } @else {
        <div class="grid">
          @for (cat of cats(); track cat.id) {
            <div class="card">
              <h3>{{ cat.name }}</h3>
              <p>Порода: {{ cat.breed }}</p>
              <p>Шерсть: {{ getHairLabel(cat.hair_type) }}</p>
              <p>Дата рождения: {{ cat.birth_date }}</p>
              <div class="actions">
                <button [routerLink]="['/cats/edit', cat.id]">Редактировать</button>
                <button class="danger" (click)="deleteCat(cat.id!)">Удалить</button>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px; }
    .card { border: 1px solid #ccc; padding: 15px; border-radius: 8px; }
    .actions { margin-top: 10px; display: flex; gap: 10px; }
    .danger { background: #ff4c4c; color: white; }
  `]
})
export class CatListComponent implements OnInit {
  private catService = inject(CatService);
  private router = inject(Router);

  // Используем Signal для реактивного обновления UI
  cats = signal<Cat[]>([]);

  ngOnInit(): void {
    this.loadCats();
  }

  loadCats() {
    this.catService.getCats().subscribe({
      next: (data: any) => {
        console.log('Данные от сервера:', data); // Для отладки
        
        const catsArray = Array.isArray(data) ? data : (data.results || []);
        this.cats.set(catsArray);
      },
      error: (err) => console.error('Ошибка загрузки котов:', err)
    });
  }

  getHairLabel(type: string): string {
    return HairTypeLabels[type as keyof typeof HairTypeLabels] || type;
  }

  deleteCat(id: number) {
    if (confirm('Вы уверены?')) {
      this.catService.deleteCat(id).subscribe(() => this.loadCats());
    }
  }
}