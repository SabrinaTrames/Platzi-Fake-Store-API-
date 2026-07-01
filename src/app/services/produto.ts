import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private apiUrl = 'https://api.escuelajs.co/api/v1/products';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<any[]>(this.apiUrl + '?offset=0&limit=30');
  }

  buscarPorId(id: number) {
    return this.http.get<any>(this.apiUrl + '/' + id);
  }
}