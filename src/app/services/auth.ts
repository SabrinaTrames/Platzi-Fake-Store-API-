import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://api.escuelajs.co/api/v1';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<any>(this.apiUrl + '/auth/login', {
      email: email,
      password: password
    });
  }

  salvarToken(token: string) {
    localStorage.setItem('token', token);
  }

  pegarToken() {
    return localStorage.getItem('token');
  }

  estaLogado() {
    return localStorage.getItem('token') != null;
  }

  logout() {
    localStorage.removeItem('token');
  }
}