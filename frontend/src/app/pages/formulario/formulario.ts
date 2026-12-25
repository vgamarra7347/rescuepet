import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CATEGORIAS, DatosRescate, ESTADOS, URGENCIAS, codigoCaso } from '../../models/rescate';
import { RescatesService, mensajeError } from '../../services/rescates.service';

// Un solo formulario para registrar (POST) y para editar (PUT) un caso
@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './formulario.html',
})
export class Formulario implements OnInit {
  // Llega desde la ruta rescates/:id/editar; en /reportar no tiene valor
  readonly id = input<string>();

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly api = inject(RescatesService);
  private readonly router = inject(Router);

  protected readonly categorias = CATEGORIAS;
  protected readonly urgencias = URGENCIAS;
  protected readonly estados = ESTADOS;

  protected readonly esEdicion = computed(() => !!this.id());
  protected readonly codigo = computed(() => codigoCaso(this.id() ?? ''));
  protected readonly cargando = signal(false);
  protected readonly enviando = signal(false);
  protected readonly error = signal('');

  // Mismas reglas que el modelo del backend: campos obligatorios y listas cerradas
  protected readonly form = this.fb.group({
    titulo: ['', [Validators.required, Validators.maxLength(120)]],
    categoria: ['', Validators.required],
    urgencia: ['', Validators.required],
    ubicacion: [''],
    descripcion: ['', Validators.required],
    estado: ['Rescatado', Validators.required],
  });

  ngOnInit(): void {
    const id = this.id();
    if (!id) return;
    this.cargando.set(true);
    this.api.obtener(id).subscribe({
      next: (rescate) => {
        this.form.patchValue(rescate);
        this.cargando.set(false);
      },
      error: (e) => {
        this.error.set(mensajeError(e));
        this.cargando.set(false);
      },
    });
  }

  // Un campo se marca con error cuando es inválido y el usuario ya pasó por él
  protected invalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!control && control.invalid && control.touched;
  }

  protected guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    this.error.set('');

    const datos = this.form.getRawValue() as DatosRescate;
    const id = this.id();
    const peticion = id ? this.api.actualizar(id, datos) : this.api.crear(datos);

    peticion.subscribe({
      next: (rescate) => {
        const aviso = id
          ? `Se guardaron los cambios del caso ${codigoCaso(rescate._id)}.`
          : `Se registró el caso ${codigoCaso(rescate._id)}: ${rescate.titulo}.`;
        this.router.navigate(['/rescates'], { state: { aviso } });
      },
      error: (e) => {
        this.error.set(mensajeError(e));
        this.enviando.set(false);
      },
    });
  }

  protected limpiar(): void {
    this.form.reset();
    this.error.set('');
  }
}
