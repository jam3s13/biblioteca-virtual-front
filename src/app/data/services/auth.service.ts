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

  // NUEVO METODO PARA REGISTRAR LECTORES
  registrarLector(nombre: string, correo: string, contrasena: string): Observable<any> {
    const nuevoUsuario = {
      nombre: nombre,
      correoElectronico: correo, // <-- Mapeamos al nombre del campo en Java
      contrasena: contrasena
    };
    return this.http.post(`${this.endpoint}/registrar-lector`, nuevoUsuario);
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
        
        // 2. AÑADIMOS 'rol' A LA BÚSQUEDA (El nombre exacto que usa tu Spring Boot)
        const rolExtraido = payloadDecodificado.rol || payloadDecodificado.role || payloadDecodificado.roles || payloadDecodificado.authorities || null;
        
        if (Array.isArray(rolExtraido) && rolExtraido.length > 0) {
          return rolExtraido[0].authority ? rolExtraido[0].authority : rolExtraido[0];
        }

        return rolExtraido; 
        
      } catch (Error) {
        return null;
      }
    }
    return null;
  }

  esAdministrador(): boolean {
    const rol = this.obtenerRolUsuario();
    console.log("🛡️ Rol evaluado por Angular: ", rol);
    
    // Validamos ambas opciones (Con y sin prefijo ROLE_)
    return rol === 'ADMINISTRADOR' || rol === 'ROLE_ADMINISTRADOR';
  }

  esLector(): boolean {
    const rol = this.obtenerRolUsuario();
    return rol === 'LECTOR' || rol === 'ROLE_LECTOR';
  }
}