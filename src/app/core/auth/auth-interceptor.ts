import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  //first we need to clone the request to modify the failed request or any request etc.
  const modifiedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${'fgsfgfsdgsdfg'}`
    }
  });

  return next(modifiedRequest);  // later this modified cloned request needs to be sented as next request
};
