import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component')
        .then(m => m.LoginComponent)
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/layout.component')
        .then(m => m.LayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component')
            .then(m => m.DashboardComponent)
      },
      {
        path: 'alumnos',
        loadComponent: () =>
          import('./pages/alumnos/alumnos.component')
            .then(m => m.AlumnosComponent)
      },
      {
        path: 'profesores',
        loadComponent: () =>
          import('./pages/profesores/profesores.component')
            .then(m => m.ProfesoresComponent)
      },
      {
        path: 'cursos',
        loadComponent: () =>
          import('./pages/cursos/cursos.component')
            .then(m => m.CursosComponent)
      },
      {
        path: 'notas',
        loadComponent: () =>
          import('./pages/notas/notas.component')
            .then(m => m.NotasComponent)
      },
      {
        path: 'asistencias',
        loadComponent: () =>
          import('./pages/asistencias/asistencias.component')
            .then(m => m.AsistenciasComponent)
      },
      {
        path: 'libreta',
        loadComponent: () =>
          import('./pages/libreta/libreta.component')
            .then(m => m.LibretaComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
