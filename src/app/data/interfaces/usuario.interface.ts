// src/app/data/interfaces/usuario.interface.ts

export interface Usuario {
  // Identificador único del usuario registrado
  id?: number;
  
  // Nombre completo del lector o administrador
  nombre: string;
  
  // Correo electrónico utilizado como credencial única de acceso
  correo: string;
  
  // Rol del sistema que define los accesos en el frontend y backend ('ADMINISTRADOR' | 'LECTOR')
  rol: 'ADMINISTRADOR' | 'LECTOR';
}