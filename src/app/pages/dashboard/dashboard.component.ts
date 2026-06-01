import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AlumnoService } from "../../core/services/alumno.service";
import { UsuarioService } from "../../core/services/usuario.service";
import { CursoService } from "../../core/services/curso.service";
import { ToastService } from "../../core/services/toast.service";
import { AuthService } from "../../core/services/auth.service";

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent implements OnInit {

    totalAlumnos = 0;
    totalProfesores = 0;
    totalCursos = 0;
    cargando = true;

    accesos = [
        {
            titulo: 'Alumnos',
            descripcion: 'Registrar y gestionar estudiantes',
            icono: '👤',
            ruta: '/alumnos',
            color: 'purple'
        },
        {
            titulo: 'Cursos',
            descripcion: 'Administrar cursos por grado',
            icono: '📚',
            ruta: '/cursos',
            color: 'teal'
        },
        {
            titulo: 'Notas',
            descripcion: 'Registrar notas por trimestre',
            icono: '📝',
            ruta: '/notas',
            color: 'amber'
        },
        {
            titulo: 'Asistencias',
            descripcion: 'Control de asistencia diaria',
            icono: '📅',
            ruta: '/asistencias',
            color: 'coral'
        },
        {
            titulo: 'Libreta',
            descripcion: 'Consultar y descargar libretas PDF',
            icono: '📋',
            ruta: '/libreta',
            color: 'green'
        },
        {
            titulo: 'Profesores',
            descripcion: 'Gestión de usuarios del sistema',
            icono: '👥',
            ruta: '/profesores',
            color: 'blue',
            soloDirector: true
        }
    ];

    constructor(
        private alumnoSvc: AlumnoService,
        private usuarioSvc: UsuarioService,
        private cursoSvc: CursoService,
        private toast: ToastService,
        public auth: AuthService
    ) { }

    ngOnInit() {
        this.cargarEstadisticas();
    }

    cargarEstadisticas() {
        this.cargando = true;

        this.alumnoSvc.listar().subscribe({
            next: data => this.totalAlumnos = data.length,
            error: () => this.toast.error('Error', 'No se pudo cargar estadísticas de alumnos')
        });

        this.usuarioSvc.listar().subscribe({
            next: data => {
                this.totalProfesores =
                    data.filter(u => u.rol === 'PROFESOR').length;
                this.cargando = false;
            },
            error: () => { this.cargando = false; }
        });
        this.cursoSvc.listar().subscribe({
            next: data => this.totalCursos = data.length
        });
    }

    get accesosFiltrados() {
        return this.accesos.filter(a =>
            !a.soloDirector || this.auth.esDirector
        );
    }

    get saludo(): string {
        const hora = new Date().getHours();
        if (hora < 12) return 'Buenos días';
        if (hora < 18) return 'Buenas tardes';
        return 'Buenas noches';
    }
}