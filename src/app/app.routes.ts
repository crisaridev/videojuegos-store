import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './autenticacion/login/login.component';
import { RegistroComponent } from './autenticacion/registro/registro.component';
import { ListadoJuegosComponent } from './principal/listado-juegos/listado-juegos.component';
import { AgregarJuegoComponent } from './principal/agregar-juego/agregar-juego.component';

export const routes: Routes = [
  {
    path: 'autenticacion',
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'registro', component: RegistroComponent }
    ]
  },
  {
    path: 'principal',
    canActivate: [authGuard],
    children: [
      { path: 'listado', component: ListadoJuegosComponent },
      { path: 'agregar', component: AgregarJuegoComponent }
    ]
  },
  { path: '', redirectTo: '/principal/listado', pathMatch: 'full' },
  { path: '**', redirectTo: '/principal/listado' }
];