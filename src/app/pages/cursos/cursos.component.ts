import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    FormBuilder, FormGroup,
    Validators, ReactiveFormsModule
} from '@angular/forms';
import { CursoService } from '../../core/services/curso.service';
import { UsuarioService } from '../../core/services/usuario.service';
import { ToastService } from '../../core/services/toast.service';
import { AuthService } from '../../core/services/auth.service';
import { Curso } from '../../core/models/curso.model';
import { Usuario } from '../../core/models/usuario.model';
import {ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component'

@Component({
    selector: 'app-cursos',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, ConfirmDialogComponent],
    templateUrl: './cursos.component.html',
    styleUrls: ['./cursos.component.scss']
})

export class CursosComponent implements OnInit {

    cursos: Curso[] = [];
    profesores: Usuario[] = [];
    cargando = false;
    mostrarModal = false;
    editando = false;
    idEditando: number | null = null;
    mostrarConfirm = false;
    cursoAEliminar: Curso | null = null;
    form!: FormGroup;

    grados = ['1ro A', '1ro B', '2do A', '2do B',
        '3ro A', '3ro B', '4to A', '4to B',
        '5to A', '5to B'];

    constructor(
        private cursoSvc: CursoService,
        private usuarioSvc: UsuarioService,
        private toast: ToastService,
        public auth: AuthService,
        private fb: FormBuilder
    ) { }
    ngOnInit() {
        this.form = this.fb.group({
            nombre: ['', Validators.required],
            grado: ['', Validators.required],
            anioEscolar: ['2024', Validators.required],
            profesorId: [null]
        });
        this.cargar();
        this.cargarProfesores();
    }
    cargar() {
        this.cargando = true;
        this.cursoSvc.listar().subscribe({
            next: data => { this.cursos = data; this.cargando = false; },
            error: () => {
                this.toast.error('Error', 'No se pudo cargar los cursos');
                this.cargando = false;
            }
        });
    }

    cargarProfesores() {
        this.usuarioSvc.listar().subscribe({
            next: data => this.profesores =
                data.filter(u => u.rol === 'PROFESOR')
        });
    }
    abrirCrear() {
        this.editando = false;
        this.idEditando = null;
        this.form.reset({ anioEscolar: '2024', profesorId: null });
        this.mostrarModal = true;
    }

    abrirEditar(c: Curso) {
        this.editando = true;
        this.idEditando = c.id;
        this.form.patchValue({
            nombre: c.nombre,
            grado: c.grado,
            anioEscolar: c.anioEscolar,
            profesorId: c.profesorId
        });
        this.mostrarModal = true;
    }

    guardar() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.toast.warning('Formulario incompleto',
                'Completa los campos requeridos');
            return;
        }

        const datos = this.form.value;

        if (this.editando && this.idEditando) {
            this.cursoSvc.actualizar(this.idEditando, datos).subscribe({
                next: () => {
                    this.toast.success('Curso actualizado',
                        `${datos.nombre} fue modificado`);
                    this.cerrarModal(); this.cargar();
                },
                error: err => this.toast.error('Error al actualizar',
                    err.error?.error ?? 'Intenta nuevamente')
            });
        } else {
            this.cursoSvc.crear(datos).subscribe({
                next: () => {
                    this.toast.success('Curso registrado',
                        `${datos.nombre} fue agregado`);
                    this.cerrarModal(); this.cargar();
                },
                error: err => this.toast.error('Error al registrar',
                    err.error?.error ?? 'Intenta nuevamente')
            });
        }
    }

    pedirConfirmacion(c: Curso) {
        if (!this.auth.esDirector) {
            this.toast.warning('Sin permiso',
                'Solo el director puede eliminar cursos');
            return;
        }
        this.cursoAEliminar = c;
        this.mostrarConfirm = true;
    }

    onConfirmado() {
        if (!this.cursoAEliminar) return;
        this.cursoSvc.eliminar(this.cursoAEliminar.id).subscribe({
            next: () => {
                this.toast.success('Curso eliminado',
                    `${this.cursoAEliminar!.nombre} eliminado`);
                this.cursoAEliminar = null;
                this.cargar();
            },
            error: () => this.toast.error('Error',
                'No se pudo eliminar el curso')
        });
    }
    cerrarModal() { this.mostrarModal = false; }
    campo(c: string) { return this.form.get(c)!; }
}