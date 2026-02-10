import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/auth/auth-interceptor';
import { httpGlobalErrorInterceptor } from './core/http/http-global-error-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(
      withInterceptors([authInterceptor, httpGlobalErrorInterceptor])  //these interceptors executes in the order
    ),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
