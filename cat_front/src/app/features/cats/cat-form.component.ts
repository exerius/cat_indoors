import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CatService } from '../../core/services/cat.service';
import { Cat, HairType, HairTypeLabels } from '../../shared/models/interfaces';

@Component({
  selector: 'app-cat-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container" style="max-width: 500px;">
      <h2>{{ isEditing ? 'Редактировать' : 'Добавить' }} кота</h2>
      
      <form (ngSubmit)="onSubmit()" #catForm="ngForm">
        <input [(ngModel)]="cat.name" name="name" placeholder="Имя" required />
        <input [(ngModel)]="cat.breed" name="breed" placeholder="Порода" required />
        
        <select [(ngModel)]="cat.hair_type" name="hair_type" required>
          @for (entry of hairEntries; track entry.value) {
            <option [value]="entry.value">{{ entry.label }}</option>
          }
        </select>

        <input [(ngModel)]="cat.birth_date" name="birth_date" type="date" required />

        <button type="submit" [disabled]="!catForm.form.valid">
          {{ isEditing ? 'Обновить' : 'Создать' }}
        </button>
      </form>
    </div>
  `,
  styles: [`input, select, button { display: block; width: 100%; margin-bottom: 10px; padding: 8px; }`]
})
export class CatFormComponent implements OnInit {
  private catService = inject(CatService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  cat: Partial<Cat> = { hair_type: HairType.SHORT, birth_date: '' };
  isEditing = false;
  catId: number | null = null;

  hairEntries = Object.entries(HairTypeLabels).map(([value, label]) => ({ value, label }));

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditing = true;
      this.catId = +id;
      this.catService.getCats().subscribe(cats => {
        const existingCat = cats.find(c => c.id === this.catId);
        if (existingCat) this.cat = existingCat;
      });
    }
  }

  onSubmit() {
    const request = this.isEditing && this.catId
      ? this.catService.updateCat(this.catId, this.cat as Cat)
      : this.catService.createCat(this.cat as Cat);

    request.subscribe({
      next: () => this.router.navigate(['/cats']),
      error: (err) => console.error('Error saving cat:', err)
    });
  }
}