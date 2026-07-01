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
  carregando = false;

  constructor(
    private produtoService: ProdutoService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.carregando = true;
    this.produtos = [];

    this.produtoService.listar().subscribe({
      next: (dados: any[]) => {
        this.produtos = dados.map((produto) => {
          return {
            ...produto,
            imagemCorrigida: this.corrigirImagem(produto)
          };
        });

        this.carregando = false;
      },
      error: () => {
        alert('Erro ao carregar produtos.');
        this.carregando = false;
      }
    });
  }

  corrigirImagem(produto: any) {
    let imagem = '';

    if (produto.images && produto.images.length > 0) {
      imagem = produto.images[0];
    }

    if (!imagem) {
      return 'https://placehold.co/300x200?text=Sem+Imagem';
    }

    imagem = String(imagem);
    imagem = imagem.replace('[', '');
    imagem = imagem.replace(']', '');
    imagem = imagem.replaceAll('"', '');
    imagem = imagem.trim();

    if (!imagem.startsWith('http')) {
      return 'https://placehold.co/300x200?text=Sem+Imagem';
    }

    return imagem;
  }

  erroImagem(event: any) {
    event.target.src = 'https://placehold.co/300x200?text=Sem+Imagem';
  }

  produtosFiltrados() {
    return this.produtos.filter((produto) => {
      const nomeOk = produto.title
        .toLowerCase()
        .includes(this.filtroNome.toLowerCase());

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