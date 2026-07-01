import { CanDeactivateFn } from '@angular/router';

export interface FormularioComAlteracao {
  temAlteracao: () => boolean;
}

export const sairFormGuard: CanDeactivateFn<FormularioComAlteracao> = (component) => {
  if (component.temAlteracao()) {
    return confirm('Você tem alterações não salvas. Deseja sair mesmo assim?');
  }

  return true;
};