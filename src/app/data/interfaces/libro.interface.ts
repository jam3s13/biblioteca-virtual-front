// src/app/data/interfaces/libro.interface.ts
import { Categoria } from './categoria.interface';

export interface Libro {
  // Identificador único del libro (opcional al crear un nuevo libro ya que lo genera la DB)
  id?: number;
  
  // Título de la obra literaria
  titulo: string;
  
  // Autor o escritores del libro
  autor: string;
  
  // Código internacional único para libros (String debido a que puede contener guiones)
  isbn: string;
  
  // Cantidad total de copias físicas que posee la biblioteca en sus estantes
  stockTotal: number;
  
  // Cantidad de copias que están disponibles en este momento exacto para ser reservadas
  stockDisponible: number;
  
  // Estado actual calculado del libro para control visual ("DISPONIBLE" o "NO_DISPONIBLE")
  estado: string;
  
  // Relación Muchos a Uno: Cada libro pertenece a una estructura completa de Categoría
  categoria: Categoria;
}