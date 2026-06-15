// src/app/data/interfaces/categoria.interface.ts

export interface Categoria {
  // Identificador único autoincrementable proveniente de la secuencia en PostgreSQL
  id?: number; 
  
  // Nombre de la categoría (ej: "Ficción", "Ciencia", "Historia")
  nombre: string;

  descripcion?: string; // <-- AÑADE ESTA LÍNEA
}