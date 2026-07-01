import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../../services/produto';
import { FormularioComAlteracao } from '../../guards/sair-form.guard';

@Component({
  selector: 'app-produto-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './produto-form.html',
  styleUrl: './produto-form.css'
})
export class ProdutoFormComponent implements FormularioComAlteracao {
  id: number | null = null;
  alterou = false;

  produto = {
    title: '',
    price: 0,
    description: '',
    image: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtoService: ProdutoService
  ) {}

  ngOnInit() {
    const idRota = this.route.snapshot.paramMap.get('id');

    if (idRota) {
      this.id = Number(idRota);

      this.produtoService.buscarPorId(this.id).subscribe((dados: any) => {
        this.produto.title = dados.title;
        this.produto.price = dados.price;
        this.produto.description = dados.description;
        this.produto.image = dados.images[0];
      });
    }
  }

  marcarAlteracao() {
    this.alterou = true;
  }

  salvar() {
    this.alterou = false;

    if (this.id) {
      alert('Edição simulada com sucesso!');
    } else {
      alert('Cadastro simulado com sucesso!');
    }

    this.router.navigate(['/produtos']);
  }

  temAlteracao() {
    return this.alterou;
  }
}