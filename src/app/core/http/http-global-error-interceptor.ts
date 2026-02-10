import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { retry, tap } from 'rxjs';

export const httpGlobalErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    retry({ count: 3, delay: 1000 }),
    tap({ error: (error: HttpErrorResponse) => {
      if ([403, 500].includes(error.status)) // logic for generating the access token by refresh token
      console.log("the error in the request", error.message)
    }})
  )
};
