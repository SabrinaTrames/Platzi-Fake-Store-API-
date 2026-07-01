import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { CategoriaService } from '../../services/categoria';
import { FormularioComAlteracao } from '../../guards/sair-form.guard';

@Component({
  selector: 'app-categoria-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './categoria-form.html',
  styleUrl: './categoria-form.css'
})
export class CategoriaFormComponent implements FormularioComAlteracao {
  id: number | null = null;
  alterou = false;

  categoria = {
    name: '',
    image: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoriaService: CategoriaService
  ) {}

  ngOnInit() {
    const idRota = this.route.snapshot.paramMap.get('id');

    if (idRota) {
      this.id = Number(idRota);

      this.categoriaService.buscarPorId(this.id).subscribe((dados: any) => {
        this.categoria.name = dados.name;
        this.categoria.image = dados.image;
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

    this.router.navigate(['/categorias']);
  }

  temAlteracao() {
    return this.alterou;
  }
}