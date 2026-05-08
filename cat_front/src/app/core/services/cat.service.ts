import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cat } from '../../shared/models/interfaces';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CatService {
  private apiUrl = `${environment.apiUrl}/cats/`;

  constructor(private http: HttpClient) {}

  getCats(): Observable<Cat[]> {
    return this.http.get<Cat[]>(this.apiUrl);
  }

  // Изменили FormData на Cat
  createCat(cat: Cat): Observable<Cat> {
    return this.http.post<Cat>(this.apiUrl, cat);
  }

  // Изменили FormData на Cat
  updateCat(id: number, cat: Cat): Observable<Cat> {
    return this.http.patch<Cat>(`${this.apiUrl}/${id}/`, cat);
  }

  deleteCat(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}/`);
  }
}