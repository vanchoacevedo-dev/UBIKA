import { Routes } from '@angular/router';
import { Landing } from './landingPage/componentes/landing/landing';
import { RegistroUsuario } from './landingPage/componentes/registro-usuario/registro-usuario';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'landing',
    pathMatch: 'full',
  },

  {
    path: 'landing',
    component: Landing,
  },
  {
    path: 'registro-usuario',
    component: RegistroUsuario,
  },
];
