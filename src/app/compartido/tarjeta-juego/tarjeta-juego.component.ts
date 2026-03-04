import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';
import { Juego } from '../../servicios/juegos.service';

@Component({
  selector: 'app-tarjeta-juego',
  templateUrl: './tarjeta-juego.component.html',
  styleUrls: ['./tarjeta-juego.component.css'],
  standalone: true,
  imports: [NgIf]
})
export class TarjetaJuegoComponent {
  @Input() juego!: Juego;
  @Input() mostrarBotonEliminar: boolean = false;
  @Output() eliminar = new EventEmitter<number>();

  onEliminar() {
    this.eliminar.emit(this.juego.id);
  }

  // Manejar error de imagen
  onImageError(event: any) {
    event.target.src = 'https://placehold.co/400x300/2c3e50/ffffff?text=Imagen+no+disponible';
  }
}