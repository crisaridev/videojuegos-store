import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { UsuarioService } from '../../servicios/usuario.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  standalone: true,
  imports: [RouterLink, NgIf]
})
export class NavbarComponent {
  constructor(public usuarioService: UsuarioService) {}

  logout() {
    this.usuarioService.logout();
  }
}