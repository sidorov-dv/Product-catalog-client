import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, API_CATEGORIES } from '../constants/constants';

@Injectable({ providedIn: 'root' })
export class CategoryService {

  constructor(private http: HttpClient) {}

  public getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(API_CATEGORIES);
  }

  public getCategoryById(id: string): Observable<Category> {
    return this.http.get<Category>(`${API_CATEGORIES}/${id}`);
  }

  public createCategory(catName: string): Observable<Category> {
    return this.http.post<Category>(API_CATEGORIES, { name: catName });
  }

  public updateCategory(id: string, catName: string): Observable<Category> {
    return this.http.put<Category>(`${API_CATEGORIES}/${id}`, { name: catName });

  }

  public deleteCategory(id: string): Observable<any> {
    return this.http.delete(`${API_CATEGORIES}/${id}`);
  }
}
