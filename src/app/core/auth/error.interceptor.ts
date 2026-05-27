import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { StorageService } from '../storage/storage.service';
import { ToastrService } from 'ngx-toastr';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router  = inject(Router);
  const storage = inject(StorageService);
  const toastr  = inject(ToastrService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      switch (err.status) {
        case 401:
          storage.clearAll();
          router.navigate(['/login/index']);
          toastr.warning('Su sesión ha expirado. Inicie sesión nuevamente.', 'Sesión expirada');
          break;
        case 403:
          toastr.error('No tiene permisos para realizar esta acción.', 'Acceso denegado');
          router.navigate(['/login/index']);
          break;
        case 500:
          toastr.error('Error interno del servidor. Intente más tarde.', 'Error del servidor');
          break;
        case 502:
        case 503:
          toastr.error('El servidor no está disponible. Intente más tarde.', 'Servicio no disponible');
          break;
      }
      return throwError(() => err);
    })
  );
};
