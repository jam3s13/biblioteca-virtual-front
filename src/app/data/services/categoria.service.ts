import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria } from '../interfaces/categoria.interface'; // Ajusta la ruta si es diferente

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private url = 'http://localhost:8080/api/categorias';

  constructor(private http: HttpClient) {}

  // Leer (GET)
  listar(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.url);
  }

  // Crear (POST)
  crear(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(this.url, categoria);
  }

  // Actualizar (PUT)
  actualizar(id: number, categoria: Categoria): Observable<Categoria> {
    return this.http.put<Categoria>(`${this.url}/${id}`, categoria);
  }

  // Eliminar (DELETE)
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}