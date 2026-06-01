import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import{UsuarioService} from '../../core/services/usuario.service';
import{ ToastService} from '../../core/services/toast.service';
import {AuthService} from '../../core/services/auth.service';
import {Usuario} from '../../core/models/usuario.model';
import {ConfirmDialogComponent} from '../../shared/components/confirm-dialog/confirm-dialog.component';
import {RolCountPipe} from '../../shared/pipes/rol-count.pipe';

@Component({
    selector: 'app-profesores',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, ConfirmDialogComponent, RolCountPipe],
    templateUrl: './profesores.component.html',
    styleUrls: ['./profesores.component.scss']
})
export class ProfesoresComponent implements OnInit {

    usuarios : Usuario[] = [];
    cargando = false;
    mostrarModal = false;
    mostrarConfirm = false;
    editando = false;
    idEditando: number | null = null;
    usuarioAEliminar: Usuario | null = null;
    form!: FormGroup;

    roles = [
        {valor: 'PROFESOR', label: 'Profesor'},
        {valor: 'DIRECTOR', label: 'Director'}
    ];


    constructor(
        private usuarioSvc: UsuarioService,
        private toast: ToastService,
        private auth: AuthService,
        private fb: FormBuilder
    ){}

    ngOnInit() {
        this.form = this.fb.group({
            dni: ['', [Validators.required,
                      Validators.pattern(/^\d{8}$/)]],
            nombre: ['', Validators.required],
            apellido: ['', Validators.required],
            password: ['', [Validators.required, Validators.minLength(6)]],
            rol: ['PROFESOR', Validators.required]
        });
        this.cargar();
    }

    cargar(){
        this.cargando = true;
        this.usuarioSvc.listar().subscribe({
            next: data => {
                this.usuarios = data;
                this.cargando = false;
            },
            error: () => {
                this.toast.error('Error', 'No se pudo cargar la lista de usuarios');
                this.cargando = false;
            }
        });
    }

    abrirCrear(){
        this.editando = false;
        this.idEditando = null;
        this.form.reset({ rol: 'PROFESOR'});
        //Password obligatorio al crear
        this.form.get('password')!.setValidators([Validators.required, Validators.minLength(6)]);
        this.form.get('password')!.updateValueAndValidity();
        this.mostrarModal = true;
    }

    abrirEditar(u:Usuario){
        this.editando = true;
        this.idEditando = u.id;
        this.form.patchValue({
            dni: u.dni,
            nombre: u.nombre,
            apellido: u.apellido,
            password: '',
            rol: u.rol
        });
        //Password opcional al editar
        this.form.get('password')!
            .setValidators(Validators.minLength(6));
        this.form.get('password')!.updateValueAndValidity();
        this.mostrarModal = true;
    }
    guardar(){
        if(this.form.invalid){
            this.form.markAllAsTouched();
            this.toast.warning('Formulario incompleto', 'Verifica todos los campos requeridos');
            return;
        }

        const datos = this.form.value;

        if(this.editando && this.idEditando){
            this.usuarioSvc.actualizar(this.idEditando, datos)
            .subscribe({
                next: () => {
                    this.toast.success('Usuario actualizado', `${datos.nombre} ${datos.apellido} fue modificado`);
                    this.cerrarModal();
                    this.cargar();
                },
                error: err => this.toast.error('Error al actualizar', err.error?.error ?? 'Intenta nuevamente')
            });
        }else {
            this.usuarioSvc.crear(datos).subscribe({
                next: () => {
                    this.toast.success('Usuario Registrado', `${datos.nombre} ${datos.apellido} fue agregado`);
                    this.cerrarModal();
                    this.cargar();
                },
                error: err => this.toast.error('Error al registrar', err.error?.errror ?? 'Intenta nuevamente')
            });
        }
    }

    pedirConfirmacion(u: Usuario){
        this.usuarioAEliminar = u;
        this.mostrarConfirm = true;
    }
     onConfirmado(){
        if(!this.usuarioAEliminar) return;
        this.usuarioSvc.eliminar(this.usuarioAEliminar.id).subscribe({
            next: () => {
                this.toast.success('Usuario eliminado', `${this.usuarioAEliminar!.nombre} fue dado de baja`);
                this.usuarioAEliminar = null;
                this.cargar();
            },
            error: () => this.toast.error('Error','No se pudo eliminar el usuario')
        });
     }
     cerrarModal(){this.mostrarModal = false;}
     campo(c:string){return this.form.get(c)!;}
}