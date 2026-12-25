import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';

// Componente raíz: cabecera, menú y pie comunes a las tres vistas
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  host: { class: 'app' },
})
export class App {
  protected readonly apiUrl = environment.apiUrl;

  // En una SPA el enlace #contenido cambiaría de ruta, así que el foco se mueve a mano
  protected saltarAlContenido(evento: Event): void {
    evento.preventDefault();
    document.getElementById('contenido')?.focus();
  }
}
