import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AlumnoService } from '../../core/services/alumno.service';
import { ToastService } from '../../core/services/toast.service';
import { AuthService } from '../../core/services/auth.service';
import { Alumno } from '../../core/models/alumno.model';
import { ConfirmDialogComponent }
    from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
    selector: 'app-alumnos',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, ConfirmDialogComponent],
    templateUrl: './alumnos.component.html',
    styleUrls: ['./alumnos.component.scss']
})

export class AlumnosComponent implements OnInit {

    alumnos: Alumno[] = [];
    alumnosFiltrados: Alumno[] = [];
    cargando = false;
    mostrarModal = false;
    editando = false;
    idEditando: number | null = null;
    busqueda = '';
    mostrarConfirm = false;
    alumnoAEliminar: Alumno | null = null;
    form!: FormGroup;

    grados = ['1ro A', '1ro B', '2do A', '2do B', '3ro A', '3ro B', '4to A', '4to B', '5to A', '5to B'];

    constructor(
        private alumnoSvc: AlumnoService,
        private toast: ToastService,
        protected auth: AuthService,
        private fb: FormBuilder
    ) { }
    ngOnInit() {
        this.iniciarForm();
        this.cargar();
    }

    iniciarForm() {
        this.form = this.fb.group({
            dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
            nombre: ['', Validators.required],
            apellido: ['', Validators.required],
            fechaNacimiento: ['', Validators.required],
            grado: ['', Validators.required],
            seccion: ['', Validators.required],
            anioEscolar: ['2024', Validators.required],
        });
    }

    cargar() {
        this.cargando = true;
        this.alumnoSvc.listar().subscribe({
            next: data => {
                this.alumnos = data;
                this.alumnosFiltrados = data;
                this.cargando = false;
            },
            error: () => {
                this.toast.error('Error', 'No se pudo cargar la lista de alumnos');
                this.cargando = false;
            }
        });
    }
    buscar(evento: Event) {
        const texto = (evento.target as HTMLInputElement).value.trim().toLowerCase();
        this.busqueda = texto;
        if (!texto) {
            this.alumnosFiltrados = this.alumnos;
            return;
        }
        this.alumnoSvc.buscar(texto).subscribe({
            next: data => this.alumnosFiltrados = data,
            error: () => this.toast.error('Error', 'Error en la búsqueda')
        });
    }
    abrirCrear() {
        this.editando = false;
        this.idEditando = null;
        this.form.reset({ anioEscolar: '2024' });
        this.mostrarModal = true;
    }
    abrirEditar(a: Alumno) {
        this.editando = true;
        this.idEditando = a.id;
        this.form.patchValue({
            dni: a.dni,
            nombre: a.nombre,
            apellido: a.apellido,
            fechaNacimiento: a.fechaNacimiento,
            grado: a.grado,
            seccion: a.seccion,
            anioEscolar: a.anioEscolar
        });
        this.mostrarModal = true;
    }

    guardar() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.toast.warning('Formulario incompleto',
                'Completa todos los campos requeridos');
            return;
        }

        const datos = this.form.value;

        if (this.editando && this.idEditando) {
            this.alumnoSvc.actualizar(this.idEditando, datos)
                .subscribe({
                    next: () => {
                        this.toast.success('Alumno actualizado',
                            `${datos.nombre} ${datos.apellido} fue modificado`);
                        this.cerrarModal();
                        this.cargar();
                    },
                    error: err => this.toast.error('Error al actualizar',
                        err.error?.error ?? 'Intenta nuevamente')
                });
        } else {
            this.alumnoSvc.crear(datos).subscribe({
                next: () => {
                    this.toast.success('Alumno registrado',
                        `${datos.nombre} ${datos.apellido} fue agregado`);
                    this.cerrarModal();
                    this.cargar();
                },
                error: err => this.toast.error('Error al registrar',
                    err.error?.error ?? 'Intenta nuevamente')
            });
        }
    }

    pedirConfirmacion(a: Alumno) {
        if (!this.auth.esDirector) {
            this.toast.warning('Sin permiso',
                'Solo el director puede eliminar alumnos');
            return;
        }
        this.alumnoAEliminar = a;
        this.mostrarConfirm = true;
    }

    onConfirmado() {
        if (!this.alumnoAEliminar) return;
        this.alumnoSvc.eliminar(this.alumnoAEliminar.id).subscribe({
            next: () => {
                this.toast.success('Alumno eliminado',
                    `${this.alumnoAEliminar!.nombre} fue dado de baja`);
                this.alumnoAEliminar = null;
                this.cargar();
            },
            error: () => this.toast.error('Error',
                'No se pudo eliminar el alumno')
        });
    }
    cerrarModal() { this.mostrarModal = false; }
    campo(c: string) { return this.form.get(c)!; }

}