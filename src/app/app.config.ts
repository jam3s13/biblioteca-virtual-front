// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';

// Importa el interceptor que creaste en el paso anterior
import { AuthInterceptor } from './helpers/auth.interceptor'; // <-- Ajusta la ruta si es necesario

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // 1. Habilitamos HttpClient y le indicamos que busque interceptores inyectados
    provideHttpClient(withInterceptorsFromDi()),
    
    // 2. Registramos globalmente nuestro interceptor de seguridad
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ]
};