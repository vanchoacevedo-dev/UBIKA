import { Component, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {
  modalUsuarioRegistro = false;

  abrirModalUsuarioRegistro() {
    this.modalUsuarioRegistro = true;
    console.log('no abre', this.modalUsuarioRegistro);
  }
  cerrarModalUsuarioRegistro() {
    this.modalUsuarioRegistro = false;
  }
}
