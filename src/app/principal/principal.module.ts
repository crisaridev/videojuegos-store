import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrincipalRoutingModule } from './principal-routing.module';
import { ListadoJuegosComponent } from './listado-juegos/listado-juegos.component';
import { AgregarJuegoComponent } from './agregar-juego/agregar-juego.component';


@NgModule({
  declarations: [
    ListadoJuegosComponent,
    AgregarJuegoComponent
  ],
  imports: [
    CommonModule,
    PrincipalRoutingModule
  ]
})
export class PrincipalModule { }
