import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login';
import { ProdutosComponent } from './pages/produtos/produtos';
import { CategoriasComponent } from './pages/categorias/categorias';
import { ProdutoFormComponent } from './pages/produto-form/produto-form';
import { CategoriaFormComponent } from './pages/categoria-form/categoria-form';

import { authGuard } from './guards/auth.guard';
import { sairFormGuard } from './guards/sair-form.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'produtos',
    component: ProdutosComponent,
    canActivate: [authGuard]
  },
  {
    path: 'categorias',
    component: CategoriasComponent,
    canActivate: [authGuard]
  },
  {
    path: 'produtos/novo',
    component: ProdutoFormComponent,
    canActivate: [authGuard],
    canDeactivate: [sairFormGuard]
  },
  {
    path: 'produtos/editar/:id',
    component: ProdutoFormComponent,
    canActivate: [authGuard],
    canDeactivate: [sairFormGuard]
  },
  {
    path: 'categorias/nova',
    component: CategoriaFormComponent,
    canActivate: [authGuard],
    canDeactivate: [sairFormGuard]
  },
  {
    path: 'categorias/editar/:id',
    component: CategoriaFormComponent,
    canActivate: [authGuard],
    canDeactivate: [sairFormGuard]
  },
  {
    path: '',
    redirectTo: 'produtos',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'produtos'
  }
];