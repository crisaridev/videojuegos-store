import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
import { TarjetaJuegoComponent } from './tarjeta-juego/tarjeta-juego.component';



@NgModule({
  declarations: [
    NavbarComponent,
    TarjetaJuegoComponent
  ],
  imports: [
    CommonModule
  ]
})
export class CompartidoModule { }
