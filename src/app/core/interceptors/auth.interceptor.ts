import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth  = inject(AuthService);
  const toast = inject(ToastService);
  const token = auth.token;

  const reqConToken = token
    ? req.clone({
        headers: req.headers.set(
          'Authorization', `Bearer ${token}`)
      })
    : req;

  return next(reqConToken).pipe(
    catchError(err => {
      switch (err.status) {
        case 401:
          toast.error('Sesión expirada',
            'Por favor inicia sesión nuevamente');
          auth.logout();
          break;
        case 403:
          toast.error('Sin permiso',
            'No tienes acceso a esta acción');
          break;
        case 0:
          toast.error('Sin conexión',
            'No se pudo conectar con el servidor');
          break;
        default:
          // Los errores específicos los maneja cada componente
          break;
      }
      return throwError(() => err);
    })
  );
};