import { HttpEvent, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { SpinnerService } from './spinner.service';
import { inject } from '@angular/core';
import { tap } from 'rxjs';

export const HttpLoadStatusInterceptor: HttpInterceptorFn = (req, next) => {
  let spinnerService = inject(SpinnerService);
  spinnerService.show();
  //console.log(req);
  return next(req).pipe(tap((event: HttpEvent<any>) => {
        if (event instanceof HttpResponse) {
            spinnerService.hide();
        }
    }, (error) => {
        spinnerService.hide();
    }));
};
