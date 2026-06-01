import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder, FormGroup,
  Validators, ReactiveFormsModule
} from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { AsistenciaService } from '../../core/services/asistencia.service';
import { AlumnoService } from '../../core/services/alumno.service';
import { ToastService } from '../../core/services/toast.service';
import { Asistencia } from '../../core/models/asistencia.model';
import { Alumno } from '../../core/models/alumno.model';
import { FilterEstadoPipe } from '../../shared/pipes/filter-estado.pipe';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';


@Component({
  selector: 'app-asistencias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, FilterEstadoPipe, ConfirmDialogComponent  ],
  templateUrl: './asistencias.component.html',
  styleUrls: ['./asistencias.component.scss']
})
export class AsistenciasComponent implements OnInit {

  asistencias: Asistencia[] = [];
  alumnos: Alumno[] = [];
  mostrarModal = false;
  editando = false;
  mostrarConfirm = false;
  asistenciaAEliminar: Asistencia | null = null;
  idEditando: number | null = null;
  alumnoSelId: number | null = null;
  form!: FormGroup;

  estados = [
    { valor: 'PRESENTE', label: 'Presente', clase: 'badge--green' },
    { valor: 'TARDE', label: 'Tardanza', clase: 'badge--amber' },
    { valor: 'FALTA', label: 'Falta', clase: 'badge--red' }
  ];

  constructor(
    private asistenciaSvc: AsistenciaService,
    private alumnoSvc: AlumnoService,
    private toast: ToastService,
    private fb: FormBuilder
  ) { }

  ngOnInit() {
    this.form = this.fb.group({
      alumnoId: [null, Validators.required],
      fecha: ['', Validators.required],
      estado: ['', Validators.required]
    });
    this.cargarAlumnos();
  }

  cargarAlumnos() {
    this.alumnoSvc.listar().subscribe({
      next: data => this.alumnos = data
    });
  }

  cargarAsistencias() {
    if (!this.alumnoSelId) {
      this.toast.info('Selecciona un alumno',
        'Elige un alumno para ver su asistencia');
      return;
    }
    this.asistenciaSvc.porAlumno(this.alumnoSelId).subscribe({
      next: data => {
        this.asistencias = data;
        if (data.length === 0) this.toast.info('Sin registros',
          'No hay asistencias para este alumno');
      },
      error: () => this.toast.error('Error',
        'No se pudo cargar la asistencia')
    });
  }

  onAlumnoChange(e: Event) {
    this.alumnoSelId =
      Number((e.target as HTMLSelectElement).value) || null;
    if (this.alumnoSelId) this.cargarAsistencias();
  }

  abrirCrear() {
    this.editando = false;
    this.idEditando = null;
    const hoy = new Date().toISOString().split('T')[0];
    this.form.reset({
      alumnoId: this.alumnoSelId,
      fecha: hoy,
      estado: 'PRESENTE'
    });
    this.mostrarModal = true;
  }

  abrirEditar(a: Asistencia) {
    this.editando = true;
    this.idEditando = a.id;
    this.form.patchValue({
      alumnoId: a.alumnoId,
      fecha: a.fecha,
      estado: a.estado
    });
    this.mostrarModal = true;
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Formulario incompleto',
        'Completa todos los campos');
      return;
    }

    const datos = this.form.value;

    if (this.editando && this.idEditando) {
      this.asistenciaSvc.actualizar(this.idEditando, datos)
        .subscribe({
          next: () => {
            this.toast.success('Asistencia actualizada',
              'El registro fue modificado');
            this.cerrarModal(); this.cargarAsistencias();
          },
          error: err => this.toast.error('Error al actualizar',
            err.error?.error ?? 'Intenta nuevamente')
        });
    } else {
      this.asistenciaSvc.registrar(datos).subscribe({
        next: () => {
          this.toast.success('Asistencia registrada',
            `Estado: ${datos.estado} — ${datos.fecha}`);
          this.cerrarModal(); this.cargarAsistencias();
        },
        error: err => this.toast.error('Error al registrar',
          err.error?.error ?? 'Intenta nuevamente')
      });
    }
  }

  pedirConfirmacion(a: Asistencia) {
    this.asistenciaAEliminar = a;
    this.mostrarConfirm = true;
  }

  onConfirmado() {
    if (!this.asistenciaAEliminar) return;
    this.asistenciaSvc.eliminar(this.asistenciaAEliminar.id)
      .subscribe({
        next: () => {
          this.toast.success('Eliminado',
            'Registro de asistencia removido');
          this.asistenciaAEliminar = null;
          this.cargarAsistencias();
        },
        error: () => this.toast.error('Error',
          'No se pudo eliminar el registro')
      });
  }

  claseEstado(estado: string) {
    return this.estados.find(e => e.valor === estado)
      ?.clase ?? '';
  }

  labelEstado(estado: string) {
    return this.estados.find(e => e.valor === estado)
      ?.label ?? estado;
  }

  cerrarModal() { this.mostrarModal = false; }
  campo(c: string) { return this.form.get(c)!; }
}