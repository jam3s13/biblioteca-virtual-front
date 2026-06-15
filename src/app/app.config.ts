// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
// Cambiamos withInterceptorsFromDi por withInterceptors
import { provideHttpClient, withInterceptors } from '@angular/common/http';

// Importamos la constante funcional
import { authInterceptor } from './helpers/auth.interceptor'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Registramos directamente nuestro interceptor funcional
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};