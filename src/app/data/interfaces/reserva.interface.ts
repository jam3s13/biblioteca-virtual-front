// src/app/data/interfaces/reserva.interface.ts
import { Usuario } from './usuario.interface';
import { Libro } from './libro.interface';

export interface Reserva {
  // Identificador transaccional de la reserva
  id?: number;
  
  // El usuario de rol 'LECTOR' que generó la solicitud del libro
  usuario: Usuario;
  
  // El libro físico específico que ha sido solicitado
  libro: Libro;
  
  // Fecha y hora exacta en la que el usuario hizo clic en "Reservar" desde el Frontend
  fechaReserva: string | Date;
  
  // Fecha límite calculada por el backend para devolver el libro (Ej: fecha entrega + 14 días)
  fechaLimiteDevolucion?: string | Date;
  
  // Fecha real en la que el Administrador le entregó físicamente el libro al lector
  fechaEntregaReal?: string | Date;
  
  // Fecha real en la que el lector regresó el libro físico al mostrador de la biblioteca
  fechaDevolucionReal?: string | Date;
  
  // Estado gobernado por la máquina de estados del backend:
  // 'PENDIENTE_RECOGIDA' | 'ENTREGADO' | 'DEVUELTO' | 'VENCIDO' | 'CANCELADA'
  estado: 'PENDIENTE_RECOGIDA' | 'ENTREGADO' | 'DEVUELTO' | 'VENCIDO' | 'CANCELADA';
}