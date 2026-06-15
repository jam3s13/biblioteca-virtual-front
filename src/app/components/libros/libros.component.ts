import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { LibroService } from '../../data/services/libro.service';
import { AuthService } from '../../data/services/auth.service';
import { CategoriaService } from '../../data/services/categoria.service'; // Asegúrate de tener este servicio
import { Libro } from '../../data/interfaces/libro.interface';
import { Categoria } from '../../data/interfaces/categoria.interface';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.scss'],
})
export class LibrosComponent implements OnInit {
  libros: Libro[] = [];
  categorias: Categoria[] = []; // Lista para el select
  esAdmin: boolean = false;

  libroSeleccionado: any = null;

  private fb = inject(FormBuilder);
  private modalService = inject(NgbModal);

  libroForm!: FormGroup;

  constructor(
    private libroService: LibroService,
    private authService: AuthService,
    private categoriaService: CategoriaService,
  ) {}

  ngOnInit(): void {
    this.esAdmin = this.authService.esAdministrador();
    this.cargarLibros();
    // CORRECCIÓN: Solo cargamos las categorías si es Administrador (para el modal)
    if (this.esAdmin) {
      this.cargarCategorias();
    }
    this.libroForm = this.fb.group({
      titulo: ['', Validators.required],
      autor: ['', Validators.required],
      isbn: ['', [Validators.required, Validators.maxLength(20)]],
      stockTotal: [1, [Validators.required, Validators.min(1)]],
      categoriaId: ['', Validators.required], // Campo obligatorio para la relación
    });
  }

  cargarLibros(): void {
    this.libroService.obtenerCatalogo().subscribe({
      next: (data) => (this.libros = data),
      error: (err) => console.error('Error al cargar libros', err),
    });
  }

  cargarCategorias(): void {
    this.categoriaService.listar().subscribe({
      next: (data) => (this.categorias = data),
      error: (err) => console.error('Error al cargar categorías', err),
    });
  }

  abrirModal(content: any): void {
    this.libroSeleccionado = null; // IMPORTANTE: Resetea esto al crear
    this.libroForm.reset({ stockTotal: 1, categoriaId: '' });
    this.modalService.open(content, { ariaLabelledBy: 'modal-nuevo-libro' });
  }

  guardarLibro(modal: any): void {
    if (this.libroForm.valid) {
      const formData = this.libroForm.value;

      // CORRECCIÓN 1: Construcción inteligente del objeto
      const libroData = {
        titulo: formData.titulo,
        autor: formData.autor,
        isbn: formData.isbn,
        stockTotal: formData.stockTotal,

        // CORRECCIÓN 2 (Bug de Stock): Si es edición, respetamos el stockDisponible que ya tenía en la base de datos.
        // Si es un libro nuevo, el disponible es igual al total.
        stockDisponible: this.libroSeleccionado
          ? this.libroSeleccionado.stockDisponible
          : formData.stockTotal,
        estado: 'DISPONIBLE',

        // CORRECCIÓN 3: Aseguramos que el ID de la categoría se envíe como un Número Entero
        categoria: { id: Number(formData.categoriaId) },
      } as any;

      if (this.libroSeleccionado) {
        // --- MODO EDICIÓN ---
        this.libroService
          .actualizarLibro(this.libroSeleccionado.id, libroData)
          .subscribe({
            next: () => {
              this.cargarLibros();
              this.libroSeleccionado = null;
              modal.close();
            },
            error: (err) => {
              console.error('Error al actualizar:', err);
              alert(
                'Error al actualizar. Verifica que el ISBN no esté duplicado en otro libro.',
              );
            },
          });
      } else {
        // --- MODO CREACIÓN ---
        this.libroService.crearLibro(libroData).subscribe({
          next: () => {
            this.cargarLibros();
            modal.close();
          },
          error: (err) => {
            console.error('Error al crear:', err);
            alert('Error al crear el libro.');
          },
        });
      }
    }
  }

  // 2. Método para capturar el clic en la fila
  // 2. Método para capturar el clic en la fila
  seleccionarFila(libro: any) {
    // Si haces clic en el mismo, se deselecciona; si no, seleccionas el nuevo
    this.libroSeleccionado = this.libroSeleccionado === libro ? null : libro;
  }

  // 3. Métodos de acción (que usarán el libroSeleccionado)

  // NUEVO: Lógica de Edición reutilizando tu modal
  editarLibro(content: any) {
    if (this.libroSeleccionado) {
      console.log('Editando:', this.libroSeleccionado.id);

      // Llenamos el formulario con los datos de la fila seleccionada
      this.libroForm.patchValue({
        titulo: this.libroSeleccionado.titulo,
        autor: this.libroSeleccionado.autor,
        isbn: this.libroSeleccionado.isbn,
        stockTotal: this.libroSeleccionado.stockTotal,
        categoriaId: this.libroSeleccionado.categoria?.id || '',
      });

      // Abrimos el mismo modal que usas para crear
      this.modalService.open(content, { ariaLabelledBy: 'modal-editar-libro' });
    }
  }

  // CORREGIDO: Llamada al servicio correcta
  eliminarLibro() {
    if (this.libroSeleccionado) {
      const confirmacion = confirm(
        `¿Estás seguro de eliminar "${this.libroSeleccionado.titulo}"?`,
      );
      if (confirmacion) {
        // CORRECCIÓN AQUÍ: Se cambió .eliminar por .eliminarLibro
        this.libroService.eliminarLibro(this.libroSeleccionado.id).subscribe({
          next: () => {
            this.cargarLibros(); // Refrescas la tabla
            this.libroSeleccionado = null; // Limpias la selección tras borrar
            alert('Libro eliminado correctamente');
          },
          error: (err) => {
            console.error('Error al eliminar:', err);
            alert(
              'No se pudo eliminar el libro. Puede que tenga reservas activas.',
            );
          },
        });
      }
    }
  }
}
