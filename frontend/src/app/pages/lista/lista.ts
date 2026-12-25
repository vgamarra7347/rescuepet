import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  BADGE_ESTADO, BADGE_URGENCIA, ESTADOS, Rescate, URGENCIAS, codigoCaso, masRecientes,
} from '../../models/rescate';
import { RescatesService, mensajeError } from '../../services/rescates.service';

// Lista de rescates: muestra GET /rescates y elimina con DELETE /rescates/:id
@Component({
  selector: 'app-lista',
  imports: [RouterLink],
  templateUrl: './lista.html',
})
export class Lista implements OnInit {
  private readonly api = inject(RescatesService);

  protected readonly rescates = signal<Rescate[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');
  // Mensaje que deja el formulario al guardar (history.state) o el borrado de un caso
  protected readonly aviso = signal<string>(history.state?.aviso ?? '');
  protected readonly filtro = signal('');
  protected readonly eliminando = signal('');

  // Urgencia alta primero y, dentro de cada nivel, los más recientes arriba
  protected readonly visibles = computed(() =>
    this.rescates()
      .filter((r) => !this.filtro() || r.estado === this.filtro())
      .sort((a, b) => URGENCIAS.indexOf(a.urgencia) - URGENCIAS.indexOf(b.urgencia)),
  );

  protected readonly estados = ESTADOS;
  protected readonly badgeEstado = BADGE_ESTADO;
  protected readonly badgeUrgencia = BADGE_URGENCIA;
  protected readonly codigo = codigoCaso;

  ngOnInit(): void {
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.error.set('');
    this.api.listar().subscribe({
      next: (lista) => {
        this.rescates.set(masRecientes(lista));
        this.cargando.set(false);
      },
      error: (e) => {
        this.error.set(mensajeError(e));
        this.cargando.set(false);
      },
    });
  }

  protected eliminar(rescate: Rescate): void {
    if (!confirm(`¿Eliminar el caso ${codigoCaso(rescate._id)} "${rescate.titulo}"? Esta acción no se puede deshacer.`)) {
      return;
    }
    this.eliminando.set(rescate._id);
    this.api.eliminar(rescate._id).subscribe({
      next: (respuesta) => {
        this.rescates.update((lista) => lista.filter((r) => r._id !== rescate._id));
        this.aviso.set(`${respuesta.mensaje}: ${rescate.titulo}.`);
        this.eliminando.set('');
      },
      error: (e) => {
        this.error.set(mensajeError(e));
        this.eliminando.set('');
      },
    });
  }
}
