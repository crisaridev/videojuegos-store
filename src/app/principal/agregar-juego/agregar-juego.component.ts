import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JuegosService } from '../../servicios/juegos.service';

@Component({
  selector: 'app-agregar-juego',
  templateUrl: './agregar-juego.component.html',
  styleUrls: ['./agregar-juego.component.css'],
  standalone: true,
  imports: [FormsModule]
})
export class AgregarJuegoComponent {
  juego = {
    titulo: '',
    genero: '',
    precio: 0,
    plataforma: '',
    imagen: 'https://placehold.co/400x300/2c3e50/ffffff?text=Nuevo+Juego',
    descripcion: ''
  };

  constructor(
    private juegosService: JuegosService,
    private router: Router
  ) {}

  onSubmit() {
    this.juegosService.agregarJuego({...this.juego});
    this.router.navigate(['/principal/listado']);
  }
}