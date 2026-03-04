import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'autenticacion', 
    loadChildren: () => import('./autenticacion/autenticacion.module').then(m => m.AutenticacionModule) 
  },
  { 
    path: 'principal', 
    loadChildren: () => import('./principal/principal.module').then(m => m.PrincipalModule) 
  },
  { path: '', redirectTo: '/principal/listado', pathMatch: 'full' },
  { path: '**', redirectTo: '/principal/listado' }
];