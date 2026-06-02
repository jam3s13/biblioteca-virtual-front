// src/app/data/services/reserva.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Reserva } from '../interfaces/reserva.interface';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {
  // URL conectada al controlador de reservas: 'http://localhost:8080/api/reservas'
  private endpoint = `${environment.apiUrl}/reservas`;

  constructor(private http: HttpClient) { }

  /**
   * Método que el usuario (LECTOR) llama al dar clic en "Reservar".
   * Enviamos el ID del usuario y el ID del libro al backend para que Spring Boot
   * valide el límite de 3 libros y procese la concurrencia del stock.
   */
  crearReserva(idUsuario: number, idLibro: number): Observable<Reserva> {
    // Mandamos los IDs en el cuerpo (body) de la petición POST
    const body = { usuarioId: idUsuario, libroId: idLibro };
    return this.http.post<Reserva>(this.endpoint, body);
  }

  /**
   * Método para que el lector vea su historial, o el administrador vea los pendientes.
   */
  obtenerReservasPorUsuario(idUsuario: number): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(`${this.endpoint}/usuario/${idUsuario}`);
  }
}