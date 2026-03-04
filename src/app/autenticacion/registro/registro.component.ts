import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { UsuarioService } from '../../servicios/usuario.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css'],
  standalone: true,
  imports: [FormsModule, RouterLink, NgIf]
})
export class RegistroComponent {
  usuario = {
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  };
  error: string = '';
  success: string = '';

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.usuario.password !== this.usuario.confirmPassword) {
      this.error = 'Las contraseñas no coinciden';
      return;
    }

    if (this.usuario.password.length < 6) {
      this.error = 'La contraseña debe tener al menos 6 caracteres';
      return;
    }

    const nuevoUsuario = {
      nombre: this.usuario.nombre,
      email: this.usuario.email,
      password: this.usuario.password
    };

    if (this.usuarioService.registrar(nuevoUsuario)) {
      this.success = 'Registro exitoso. Redirigiendo al login...';
      this.error = '';
      setTimeout(() => {
        this.router.navigate(['/autenticacion/login']);
      }, 2000);
    } else {
      this.error = 'El email ya está registrado';
      this.success = '';
    }
  }
}