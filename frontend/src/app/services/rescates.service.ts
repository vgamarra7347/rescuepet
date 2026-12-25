import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { DatosRescate, Rescate } from '../models/rescate';

// Único lugar de la SPA que conoce las rutas de la API REST de la Actividad 8
@Injectable({ providedIn: 'root' })
export class RescatesService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/rescates`;

  // GET /rescates
  listar(): Observable<Rescate[]> {
    return this.http.get<Rescate[]>(this.url);
  }

  // GET /rescates/:id
  obtener(id: string): Observable<Rescate> {
    return this.http.get<Rescate>(`${this.url}/${id}`);
  }

  // POST /rescates
  crear(datos: DatosRescate): Observable<Rescate> {
    return this.http.post<Rescate>(this.url, datos);
  }

  // PUT /rescates/:id
  actualizar(id: string, datos: DatosRescate): Observable<Rescate> {
    return this.http.put<Rescate>(`${this.url}/${id}`, datos);
  }

  // DELETE /rescates/:id
  eliminar(id: string): Observable<{ mensaje: string }> {
    return this.http.delete<{ mensaje: string }>(`${this.url}/${id}`);
  }
}

// Convierte el error de una petición en un texto para mostrar en pantalla
export function mensajeError(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'No se pudo conectar con la API. Si el servidor estuvo inactivo, espere un minuto y vuelva a intentarlo.';
  }
  return error.error?.error ?? `La API respondió con el código ${error.status}.`;
}
