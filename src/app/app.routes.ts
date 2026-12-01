import { Routes } from '@angular/router';
import { Landing } from './landingPage/componentes/landing/landing';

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
];
