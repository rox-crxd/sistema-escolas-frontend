import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder, FormGroup,
  Validators, ReactiveFormsModule
} from '@angular/forms';
import { NotaService } from '../../core/services/nota.service';
import { AlumnoService } from '../../core/services/alumno.service';
import { CursoService } from '../../core/services/curso.service';
import { ToastService } from '../../core/services/toast.service';
import { Nota } from '../../core/models/nota.model';
import { Alumno } from '../../core/models/alumno.model';
import { Curso } from '../../core/models/curso.model';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-notas',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, ConfirmDialogComponent],
  templateUrl: './notas.component.html',
  styleUrls: ['./notas.component.scss']
})
export class NotasComponent implements OnInit {

  notas: Nota[] = [];
  alumnos: Alumno[] = [];
  cursos: Curso[] = [];
  mostrarModal = false;
  editando = false;
  idEditando: number | null = null;
  alumnoSelId: number | null = null;
  mostrarConfirm = false;
  notaAEliminar: Nota | null = null;
  anioFiltro = '2024';
  form!: FormGroup;

  trimestres = [
    { valor: 'PRIMERO', label: '1er Trimestre' },
    { valor: 'SEGUNDO', label: '2do Trimestre' },
    { valor: 'TERCERO', label: '3er Trimestre' }
  ];

  constructor(
    private notaSvc: NotaService,
    private alumnoSvc: AlumnoService,
    private cursoSvc: CursoService,
    private toast: ToastService,
    private fb: FormBuilder
  ) { }

  ngOnInit() {
    this.form = this.fb.group({
      alumnoId: [null, Validators.required],
      cursoId: [null, Validators.required],
      nota: [null, [Validators.required,
      Validators.min(0),
      Validators.max(20)]],
      trimestre: ['', Validators.required],
      anioEscolar: ['2024', Validators.required]
    });
    this.cargarAlumnos();
    this.cargarCursos();
  }

  cargarAlumnos() {
    this.alumnoSvc.listar().subscribe({
      next: data => this.alumnos = data
    });
  }

  cargarCursos() {
    this.cursoSvc.listar().subscribe({
      next: data => this.cursos = data
    });
  }

  cargarNotas() {
    if (!this.alumnoSelId) {
      this.toast.info('Selecciona un alumno',
        'Elige un alumno para ver sus notas');
      return;
    }
    this.notaSvc.porAlumno(this.alumnoSelId, this.anioFiltro)
      .subscribe({
        next: data => {
          this.notas = data;
          if (data.length === 0) {
            this.toast.info('Sin notas',
              'Este alumno no tiene notas registradas');
          }
        },
        error: () => this.toast.error('Error',
          'No se pudieron cargar las notas')
      });
  }

  onAlumnoChange(e: Event) {
    this.alumnoSelId =
      Number((e.target as HTMLSelectElement).value) || null;
    if (this.alumnoSelId) this.cargarNotas();
  }

  abrirCrear() {
    this.editando = false;
    this.idEditando = null;
    this.form.reset({
      anioEscolar: '2024',
      alumnoId: this.alumnoSelId
    });
    this.mostrarModal = true;
  }

  abrirEditar(n: Nota) {
    this.editando = true;
    this.idEditando = n.id;
    this.form.patchValue({
      alumnoId: n.alumnoId,
      cursoId: n.cursoId,
      nota: n.nota,
      trimestre: n.trimestre,
      anioEscolar: n.anioEscolar
    });
    this.mostrarModal = true;
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Formulario incompleto',
        'Verifica todos los campos');
      return;
    }

    const datos = this.form.value;

    if (this.editando && this.idEditando) {
      this.notaSvc.actualizar(this.idEditando, datos).subscribe({
        next: () => {
          this.toast.success('Nota actualizada',
            `Nota de ${datos.nota} guardada`);
          this.cerrarModal(); this.cargarNotas();
        },
        error: err => this.toast.error('Error al actualizar',
          err.error?.error ?? 'Intenta nuevamente')
      });
    } else {
      this.notaSvc.registrar(datos).subscribe({
        next: () => {
          this.toast.success('Nota registrada',
            `Nota de ${datos.nota} en ${datos.trimestre}`);
          this.cerrarModal(); this.cargarNotas();
        },
        error: err => this.toast.error('Error al registrar',
          err.error?.error ?? 'Intenta nuevamente')
      });
    }
  }

  pedirConfirmacion(n: Nota) {
    this.notaAEliminar = n;
    this.mostrarConfirm = true;
  }
  onConfirmado() {
    if (!this.notaAEliminar) return;
    this.notaSvc.eliminar(this.notaAEliminar.id).subscribe({
      next: () => {
        this.toast.success('Nota eliminada', 'Nota removida');
        this.notaAEliminar = null;
        this.cargarNotas();
      },
      error: () => this.toast.error('Error',
        'No se pudo eliminar la nota')
    });
  }

  labelTrimestre(t: string) {
    return this.trimestres.find(x => x.valor === t)?.label ?? t;
  }

  cerrarModal() { this.mostrarModal = false; }
  campo(c: string) { return this.form.get(c)!; }
}