import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../data/services/auth.service'; // <-- Asegúrate de que la ruta sea correcta

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. Inyectamos tu AuthService en lugar del TokenStorageService
  const authService = inject(AuthService);
  
  // 2. Usamos el método que ya tienes configurado
  const token = authService.obtenerToken();

  console.log("Token interceptado: ", token); 

  // 3. Si hay token, lo adjuntamos
  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(authReq);
  }

  // 4. Si no hay token, sigue su camino
  return next(req);
};