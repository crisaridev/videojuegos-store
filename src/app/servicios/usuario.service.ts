import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private usuarios: Usuario[] = [];
  private usuarioActual: Usuario | null = null;

  constructor(private router: Router) {
    this.cargarUsuarios();
  }

  private cargarUsuarios() {
    const stored = localStorage.getItem('usuarios');
    if (stored) {
      this.usuarios = JSON.parse(stored);
    } else {
      // Usuario de ejemplo
      this.usuarios = [
        {
          id: 1,
          nombre: 'Usuario Demo',
          email: 'demo@test.com',
          password: '123456'
        }
      ];
      localStorage.setItem('usuarios', JSON.stringify(this.usuarios));
    }
  }

  registrar(usuario: Usuario): boolean {
    if (this.usuarios.find(u => u.email === usuario.email)) {
      return false;
    }
    usuario.id = this.usuarios.length + 1;
    this.usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(this.usuarios));
    return true;
  }

  login(email: string, password: string): boolean {
    const usuario = this.usuarios.find(u => u.email === email && u.password === password);
    if (usuario) {
      this.usuarioActual = usuario;
      localStorage.setItem('usuarioActual', JSON.stringify(usuario));
      return true;
    }
    return false;
  }

  logout() {
    this.usuarioActual = null;
    localStorage.removeItem('usuarioActual');
    this.router.navigate(['/autenticacion/login']);
  }

  isLoggedIn(): boolean {
    return this.usuarioActual !== null || localStorage.getItem('usuarioActual') !== null;
  }

  getUsuarioActual(): Usuario | null {
    if (!this.usuarioActual) {
      const stored = localStorage.getItem('usuarioActual');
      this.usuarioActual = stored ? JSON.parse(stored) : null;
    }
    return this.usuarioActual;
  }
}