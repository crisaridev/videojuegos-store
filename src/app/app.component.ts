import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
  // ← SIN la línea "standalone: true"
})
export class AppComponent {
  title = 'videojuegos-store';
}