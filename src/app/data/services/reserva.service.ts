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

  private endpoint = `${environment.apiUrl}/reservas`;

  constructor(private http: HttpClient) { }

   // Crear (POST)
  crearReserva(idUsuario: number, idLibro: number): Observable<Reserva> {
    const body = { usuarioId: idUsuario, libroId: idLibro };
    return this.http.post<Reserva>(this.endpoint, body);
  }

  // Leer (GET-id)
  obtenerReservasPorUsuario(idUsuario: number): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(`${this.endpoint}/usuario/${idUsuario}`);
  }
}