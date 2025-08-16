import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, API_PRODUCTS } from '../constants/constants';

@Injectable({ providedIn: 'root' })
export class ProductService {

  constructor(private http: HttpClient) {}

  public searchProducts(search: string): Observable<Product[]> {
    return this.http.post<Product[]>(`${API_PRODUCTS}/search`, { search });
  }

  public getFilteredProducts(params: {
    category?: string;
    priceMin?: number;
    priceMax?: number;
  }): Observable<Product[]> {
    const query = new URLSearchParams();
    if (params.category) query.set('category', params.category);
    if (params.category === 'all') query.delete('category');
    if (params.priceMin != null) query.set('priceMin', params.priceMin.toString());
    if (params.priceMax != null) query.set('priceMax', params.priceMax.toString());

    return this.http.get<Product[]>(`${API_PRODUCTS}${query.size ? '?' : ''}${query.toString()}`);
  }

  public getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(`${API_PRODUCTS}/${id}`);
  }

  public createProduct(product: Omit<Product, '_id'>): Observable<Product> {
    return this.http.post<Product>(API_PRODUCTS, product);
  }


  public updateProduct(id: string, product: Partial<Omit<Product, '_id'>>): Observable<Product> {
    return this.http.put<Product>(`${API_PRODUCTS}/${id}`, product);
  }

  public deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${API_PRODUCTS}/${id}`);
  }
}
