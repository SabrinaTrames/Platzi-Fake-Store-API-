import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../services/categoria';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-categorias',
  imports: [FormsModule, RouterLink],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class CategoriasComponent {
  categorias: any[] = [];
  filtroNome = '';

  constructor(
    private categoriaService: CategoriaService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.carregarCategorias();
  }

  carregarCategorias() {
    this.categoriaService.listar().subscribe((dados: any[]) => {
      this.categorias = dados;
    });
  }

  categoriasFiltradas() {
    return this.categorias.filter((categoria) =>
      categoria.name.toLowerCase().includes(this.filtroNome.toLowerCase())
    );
  }

  excluir(categoria: any) {
    alert('Exclusão simulada da categoria: ' + categoria.name);
  }

  sair() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}