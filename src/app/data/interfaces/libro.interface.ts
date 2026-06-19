import { Categoria } from './categoria.interface';

export interface Libro {
 
  id?: number;
  titulo: string;
  autor: string;
  isbn: string;
  stockTotal: number;
  stockDisponible: number;
  estado: string;
  categoria: Categoria;
}