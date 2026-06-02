// src/app/data/services/libro.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Libro } from '../interfaces/libro.interface';

@Injectable({
  providedIn: 'root'
})
export class LibroService {
  private endpoint = `${environment.apiUrl}/libros`;

  constructor(private http: HttpClient) { }

  // ==========================================
  // RUTAS PÚBLICAS O DE LECTOR (Lectura)
  // ==========================================

  obtenerCatalogo(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.endpoint);
  }

  obtenerLibroPorId(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.endpoint}/${id}`);
  }

  // ==========================================
  // RUTAS PROTEGIDAS (Solo Administrador)
  // ==========================================

  /**
   * NUEVO: Crea un nuevo libro en el sistema.
   * Spring Boot verificará el JWT y exigirá el rol ADMINISTRADOR.
   */
  crearLibro(libro: Partial<Libro>): Observable<Libro> {
    return this.http.post<Libro>(this.endpoint, libro);
  }

  /**
   * NUEVO: Actualiza la información o el stock de un libro existente.
   */
  actualizarLibro(id: number, libro: Partial<Libro>): Observable<Libro> {
    return this.http.put<Libro>(`${this.endpoint}/${id}`, libro);
  }

  /**
   * NUEVO: Elimina un libro del catálogo (si no tiene reservas activas).
   */
  eliminarLibro(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}