import { Injectable } from '@angular/core';

export interface Juego {
  id: number;
  titulo: string;
  genero: string;
  precio: number;
  plataforma: string;
  imagen: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class JuegosService {
  private juegos: Juego[] = [];

  constructor() {
    this.cargarJuegosIniciales();
  }

  private cargarJuegosIniciales() {
    const stored = localStorage.getItem('juegos');
    if (stored) {
      this.juegos = JSON.parse(stored);
    } else {
      this.juegos = [
        {
          id: 1,
          titulo: 'The Legend of Zelda: Breath of the Wild',
          genero: 'Aventura',
          precio: 59.99,
          plataforma: 'Nintendo Switch',
          imagen: 'https://placehold.co/400x300/2c3e50/ffffff?text=Zelda',
          descripcion: 'Explora un mundo abierto lleno de misterios'
        },
        {
          id: 2,
          titulo: 'God of War Ragnarök',
          genero: 'Acción',
          precio: 69.99,
          plataforma: 'PS5',
          imagen: 'https://placehold.co/400x300/2c3e50/ffffff?text=God+of+War',
          descripcion: 'La épica conclusión de la saga nórdica'
        },
        {
          id: 3,
          titulo: 'Cyberpunk 2077',
          genero: 'RPG',
          precio: 39.99,
          plataforma: 'PC',
          imagen: 'https://placehold.co/400x300/2c3e50/ffffff?text=Cyberpunk',
          descripcion: 'RPG de mundo abierto futurista'
        },
        {
          id: 4,
          titulo: 'Halo Infinite',
          genero: 'Shooter',
          precio: 59.99,
          plataforma: 'Xbox Series X',
          imagen: 'https://placehold.co/400x300/2c3e50/ffffff?text=Halo',
          descripcion: 'La nueva aventura del Jefe Maestro'
        }
      ];
      localStorage.setItem('juegos', JSON.stringify(this.juegos));
    }
  }

  getTodos(): Juego[] {
    return this.juegos;
  }

  agregarJuego(juego: Omit<Juego, 'id'>) {
    const nuevoJuego = {
      ...juego,
      id: this.juegos.length + 1
    };
    this.juegos.push(nuevoJuego);
    localStorage.setItem('juegos', JSON.stringify(this.juegos));
    return nuevoJuego;
  }

  eliminarJuego(id: number) {
    this.juegos = this.juegos.filter(j => j.id !== id);
    localStorage.setItem('juegos', JSON.stringify(this.juegos));
  }
}