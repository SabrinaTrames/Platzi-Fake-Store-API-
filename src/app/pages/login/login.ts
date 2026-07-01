import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = 'john@mail.com';
  senha = 'changeme';
  erro = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  entrar() {
    this.auth.login(this.email, this.senha).subscribe({
      next: (resposta: any) => {
        this.auth.salvarToken(resposta.access_token);
        this.router.navigate(['/produtos']);
      },
      error: () => {
        this.erro = 'Login inválido';
      }
    });
  }
}