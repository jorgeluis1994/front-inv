import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/Producto';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private readonly baseUrl = 'http://localhost:5116/api/Products';
  private readonly _http = inject(HttpClient);

  constructor() { }

  getAllProducts(): Observable<Product[]> {

    return this._http.get<Product[]>(this.baseUrl);
  }

  deleteProduct(id: number): Observable<void> {
    return this._http.delete<void>(`${this.baseUrl}/${id}`);
  }

  createProduct(product: Product): Observable<void> {
    return this._http.post<void>(`${this.baseUrl}/save`, product);
  }

  updateProduct(product: Product): Observable<void> {
    return this._http.put<void>(`${this.baseUrl}/${product.id}`, product);
  }


}
