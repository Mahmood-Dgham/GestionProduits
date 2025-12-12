import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../models/produit';

@Injectable({
  providedIn: 'root'
})
export class Produitservice {
  private Url ='http://localhost:8080/product';

  constructor(private http: HttpClient) {}

  getAllProduct(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.Url+"/all");
  }

  getProductById(id: number): Observable<Produit> {
    return this.http.get<Produit>(`${this.Url}/${id}`);
  }

  addProduct(product: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.Url, product);
  }

  updateProduct(id: number, product: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.Url}/${id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.Url}/${id}`);
  }
}

