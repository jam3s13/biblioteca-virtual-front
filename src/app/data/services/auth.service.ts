// src/app/data/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { jwtDecode } from 'jwt-decode'; // <-- Nueva importación

export interface AuthResponse {
  token: string;
  mensaje?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private endpoint = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) { }

  iniciarSesion(correo: string, contrasena: string): Observable<AuthResponse> {
    const credenciales = { correo, contrasena };
    
    return this.http.post<AuthResponse>(`${this.endpoint}/login`, credenciales).pipe(
      tap(respuesta => {
        if (respuesta && respuesta.token) {
          localStorage.setItem('jwt_token', respuesta.token);
        }
      })
    );
  }

  cerrarSesion(): void {
    localStorage.removeItem('jwt_token');
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem('jwt_token');
  }

  obtenerToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  /**
   * NUEVO: Decodifica el token para obtener el Rol del usuario
   * Asume que Spring Boot guardó el rol en el payload del JWT bajo la clave "role" o "roles"
   */
  obtenerRolUsuario(): string | null {
    const token = this.obtenerToken();
    if (token) {
      try {
        const payloadDecodificado: any = jwtDecode(token);
        // Ajusta 'role' según cómo lo envíe tu backend (ej. 'roles', 'authorities')
        return payloadDecodificado.role || null; 
      } catch (Error) {
        return null;
      }
    }
    return null;
  }

  esAdministrador(): boolean {
    return this.obtenerRolUsuario() === 'ADMINISTRADOR';
  }

  esLector(): boolean {
    return this.obtenerRolUsuario() === 'LECTOR';
  }
}