import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JuegosService, Juego } from '../../servicios/juegos.service';
import { UsuarioService } from '../../servicios/usuario.service';
import { TarjetaJuegoComponent } from '../../compartido/tarjeta-juego/tarjeta-juego.component';

@Component({
  selector: 'app-listado-juegos',
  templateUrl: './listado-juegos.component.html',
  styleUrls: ['./listado-juegos.component.css'],
  standalone: true,
  imports: [CommonModule, RouterLink, TarjetaJuegoComponent]
})
export class ListadoJuegosComponent implements OnInit {
  juegos: Juego[] = [];

  constructor(
    public juegosService: JuegosService,
    public usuarioService: UsuarioService
  ) {}

  ngOnInit() {
    this.cargarJuegos();
  }

  cargarJuegos() {
    this.juegos = this.juegosService.getTodos();
  }

  eliminarJuego(id: number) {
    if (confirm('¿Estás seguro de eliminar este juego?')) {
      this.juegosService.eliminarJuego(id);
      this.cargarJuegos();
    }
  }
}