import { Usuario } from './usuario.interface';
import { Libro } from './libro.interface';

export interface Reserva {

  id?: number;
  usuario: Usuario;
  libro: Libro;
  fechaReserva: string | Date;
  fechaLimiteDevolucion?: string | Date; //Fecha limite calculada en el backend para devolver el libro (14 dias)
  fechaEntregaReal?: string | Date; //Fecha real en la que el Admin le entregó físicamente el libro al lector
  fechaDevolucionReal?: string | Date;  // Fecha real en la que el lector regresó el libro físico
  
  estado: 'PENDIENTE_RECOGIDA' | 'ENTREGADO' | 'DEVUELTO' | 'VENCIDO' | 'CANCELADA'; //Estados en la que se mueve un libro reservado
}