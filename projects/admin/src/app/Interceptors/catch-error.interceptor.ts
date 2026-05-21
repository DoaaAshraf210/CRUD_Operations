import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { catchError, retry } from 'rxjs/operators';

export const catchErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);
  const router = inject(Router);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.error.message.includes('jwt')) {
        router.navigate(['/login']);
        localStorage.removeItem('admin_token');
      } else toastr.error(error.error.message);
      throw error;
    })
  );
};
