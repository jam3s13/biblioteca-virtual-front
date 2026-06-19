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

  // Rutas publicas 
  // Leer (GET)
  obtenerCatalogo(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.endpoint);
  }

  // Leer (GET-id)
  obtenerLibroPorId(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.endpoint}/${id}`);
  }

  //Rutas admin
  // Crear (POST)
  crearLibro(libro: Partial<Libro>): Observable<Libro> {
    return this.http.post<Libro>(this.endpoint, libro);
  }

  // Actualizar (PUT)
  actualizarLibro(id: number, libro: Partial<Libro>): Observable<Libro> {
    return this.http.put<Libro>(`${this.endpoint}/${id}`, libro);
  }

  // Eliminar (DELETE)
  eliminarLibro(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}