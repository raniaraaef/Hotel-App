import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notify = inject(NotificationService);
  const router = inject(Router);

  return next(req).pipe(
    catchError(err => {
      let message: string;
      if (err.status === 0) {
        message = 'No internet connection';
      } else if (err.status === 401) {
        message = 'Session expired — please log in again';
        router.navigate(['/login']);
      } else if (err.status === 404) {
        message = 'Resource not found (404)';
      } else if (err.status >= 500) {
        message = `Server error (${err.status})`;
      } else {
        message = `Error (${err.status})`;
      }
      notify.add(message);
      return throwError(() => new Error(message));
    })
  );
};
