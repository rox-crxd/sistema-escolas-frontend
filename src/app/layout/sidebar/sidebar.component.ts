import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {

  constructor(public auth: AuthService) {}

  menu = [
    { label: 'Dashboard',    icon: '▦', ruta: '/dashboard',   rol: null },
    { label: 'Alumnos',      icon: '👤', ruta: '/alumnos',     rol: null },
    { label: 'Profesores',   icon: '👥', ruta: '/profesores',  rol: 'DIRECTOR' },
    { label: 'Cursos',       icon: '📚', ruta: '/cursos',      rol: null },
    { label: 'Notas',        icon: '📝', ruta: '/notas',       rol: null },
    { label: 'Asistencias',  icon: '📅', ruta: '/asistencias', rol: null },
    { label: 'Libreta',      icon: '📋', ruta: '/libreta',     rol: null }
  ];

  get menuFiltrado() {
    return this.menu.filter(item =>
      !item.rol || item.rol === this.auth.usuarioActual?.rol
    );
  }

  cerrarSesion() {
    this.auth.logout();
  }
}