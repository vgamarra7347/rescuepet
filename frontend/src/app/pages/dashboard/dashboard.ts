import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  BADGE_ESTADO, BADGE_URGENCIA, ESTADOS, ICONO_CATEGORIA, Rescate, SEGMENTO_ESTADO,
  codigoCaso, fechaReporte, masRecientes,
} from '../../models/rescate';
import { RescatesService, mensajeError } from '../../services/rescates.service';

// Panel de inicio: resume los casos que devuelve GET /rescates
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe],
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private readonly api = inject(RescatesService);

  protected readonly rescates = signal<Rescate[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');

  // computed() se recalcula solo cuando cambia la lista de rescates
  protected readonly urgentes = computed(() =>
    this.rescates().filter((r) => r.urgencia === 'Alta' && r.estado !== 'Adoptado'),
  );
  protected readonly destacado = computed(() => this.urgentes()[0] ?? this.rescates()[0]);
  protected readonly seguimiento = computed(() =>
    this.rescates().filter((r) => r !== this.destacado() && r.estado !== 'Adoptado').slice(0, 3),
  );
  protected readonly conteo = computed(() =>
    ESTADOS.map((estado) => ({
      estado,
      total: this.rescates().filter((r) => r.estado === estado).length,
    })),
  );
  protected readonly ultimos = computed(() => this.rescates().slice(0, 3));

  protected readonly badgeEstado = BADGE_ESTADO;
  protected readonly badgeUrgencia = BADGE_URGENCIA;
  protected readonly segmento = SEGMENTO_ESTADO;
  protected readonly icono = ICONO_CATEGORIA;
  protected readonly codigo = codigoCaso;
  protected readonly fecha = fechaReporte;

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
}
