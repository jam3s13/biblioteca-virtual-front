import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  // Inyectamos nuestro servicio de token creado en el Paso 1
  constructor(private tokenService: TokenStorageService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    
    // Clonamos la petición original porque las peticiones en Angular son inmutables
    let authReq = request;
    
    // Obtenemos el token de nuestro servicio
    const token = this.tokenService.getToken();

    // Si el token existe, agregamos la cabecera 'Authorization: Bearer <tu_token>'
    if (token != null) {
      authReq = request.clone({
        headers: request.headers.set('Authorization', 'Bearer ' + token)
      });
    }

    // Dejamos que la petición continúe su viaje hacia Spring Boot
    return next.handle(authReq);
  }
}