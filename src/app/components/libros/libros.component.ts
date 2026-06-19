import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ReactiveFormsModule,FormsModule, FormBuilder,FormGroup,Validators,} from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LibroService } from '../../data/services/libro.service';
import { AuthService } from '../../data/services/auth.service';
import { CategoriaService } from '../../data/services/categoria.service'; 
import { Libro } from '../../data/interfaces/libro.interface';
import { Categoria } from '../../data/interfaces/categoria.interface';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.scss'],
})
export class LibrosComponent implements OnInit {
  librosOriginales: Libro[] = []; 
  libros: Libro[] = [];
  categorias: Categoria[] = []; 
  esAdmin: boolean = false;
  libroSeleccionado: any = null;

 
  filtroTexto: string = '';
  filtroCategoriaId: string = '';
  soloDisponibles: boolean = false;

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

    this.cargarCategorias(); 
    this.cargarLibros();

    this.libroForm = this.fb.group({
      titulo: ['', Validators.required],
      autor: ['', Validators.required],
      isbn: ['', [Validators.required, Validators.maxLength(20)]],
      stockTotal: [1, [Validators.required, Validators.min(1)]],
      categoriaId: ['', Validators.required], 
    });
  }

cargarLibros(): void {
    this.libroService.obtenerCatalogo().subscribe({
      next: (data) => {
        this.librosOriginales = data;
        this.aplicarFiltros(); // Aplicamos filtros iniciales (que los pasará a this.libros)
      },
      error: (err) => console.error('Error al cargar libros', err),
    });
  }

  cargarCategorias(): void {
    this.categoriaService.listar().subscribe({
      next: (data) => (this.categorias = data),
      error: (err) => console.error('Error al cargar categorías', err),
    });
  }

  // MÉTODOS DE FILTRADO

  aplicarFiltros(): void {
    let resultado = this.librosOriginales;

    // Buscador de Texto Libre (Título, Autor o ISBN)
    if (this.filtroTexto.trim()) {
      const texto = this.filtroTexto.toLowerCase().trim();
      resultado = resultado.filter(libro => 
        libro.titulo.toLowerCase().includes(texto) ||
        libro.autor.toLowerCase().includes(texto) ||
        libro.isbn.toLowerCase().includes(texto)
      );
    }

    // Filtro por Categoría
    if (this.filtroCategoriaId) {
      resultado = resultado.filter(libro => libro.categoria.id === Number(this.filtroCategoriaId));
    }

    // Filtro de Disponibilidad
    if (this.soloDisponibles) {
      resultado = resultado.filter(libro => libro.stockDisponible > 0);
    }

    this.libros = resultado; // Pintamos en la tabla
    this.libroSeleccionado = null; 
  }

  limpiarFiltros(): void {
    this.filtroTexto = '';
    this.filtroCategoriaId = '';
    this.soloDisponibles = false;
    this.aplicarFiltros();
  }

  abrirModal(content: any): void {
    this.libroSeleccionado = null; 
    this.libroForm.reset({ stockTotal: 1, categoriaId: '' });
    this.modalService.open(content, { ariaLabelledBy: 'modal-nuevo-libro' });
  }

  guardarLibro(modal: any): void {
    if (this.libroForm.valid) {
      const formData = this.libroForm.value;


      const libroData = {
        titulo: formData.titulo,
        autor: formData.autor,
        isbn: formData.isbn,
        stockTotal: formData.stockTotal,
        stockDisponible: this.libroSeleccionado
          ? this.libroSeleccionado.stockDisponible
          : formData.stockTotal,
        estado: 'DISPONIBLE',

        categoria: { id: Number(formData.categoriaId) },
      } as any;

      if (this.libroSeleccionado) {
        //Modo edicion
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
        // Modo creación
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

  // Método para capturar el clic en la fila
  seleccionarFila(libro: any) {
    // Si haces clic en el mismo, se deselecciona; si no, seleccionas el nuevo
    this.libroSeleccionado = this.libroSeleccionado === libro ? null : libro;
  }

  //Métodos de acción 
  editarLibro(content: any) {
    if (this.libroSeleccionado) {
      console.log('Editando:', this.libroSeleccionado.id);

      this.libroForm.patchValue({
        titulo: this.libroSeleccionado.titulo,
        autor: this.libroSeleccionado.autor,
        isbn: this.libroSeleccionado.isbn,
        stockTotal: this.libroSeleccionado.stockTotal,
        categoriaId: this.libroSeleccionado.categoria?.id || '',
      });

      this.modalService.open(content, { ariaLabelledBy: 'modal-editar-libro' });
    }
  }


  eliminarLibro() {
    if (this.libroSeleccionado) {
      const confirmacion = confirm(
        `¿Estás seguro de eliminar "${this.libroSeleccionado.titulo}"?`,
      );
      if (confirmacion) {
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
