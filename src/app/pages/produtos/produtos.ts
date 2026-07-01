import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProdutoService } from '../../services/produto';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-produtos',
  imports: [FormsModule, RouterLink],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
})
export class ProdutosComponent {
  produtos: any[] = [];
  filtroNome = '';
  filtroPreco = '';

  constructor(
    private produtoService: ProdutoService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.produtoService.listar().subscribe((dados: any[]) => {
      this.produtos = dados;
    });
  }

  produtosFiltrados() {
    return this.produtos.filter((produto) => {
      const nomeOk = produto.title.toLowerCase().includes(this.filtroNome.toLowerCase());

      const precoOk =
        this.filtroPreco === '' ||
        produto.price <= Number(this.filtroPreco);

      return nomeOk && precoOk;
    });
  }

  excluir(produto: any) {
    alert('Exclusão simulada do produto: ' + produto.title);
  }

  sair() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}