import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { AutenticacionModule } from './autenticacion/autenticacion.module';
import { PrincipalModule } from './principal/principal.module';
import { CompartidoModule } from './compartido/compartido.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    AutenticacionModule,
    PrincipalModule,
    CompartidoModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }