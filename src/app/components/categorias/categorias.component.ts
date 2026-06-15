import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
// IMPORTANTE: Asegúrate de tener instalado @ng-bootstrap/ng-bootstrap
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'; 
import { CategoriaService } from '../../data/services/categoria.service';
import { Categoria } from '../../data/interfaces/categoria.interface';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categorias.component.html'
})
export class CategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  categoriaSeleccionada: Categoria | null = null;
  categoriaForm!: FormGroup;
  modoEdicion = false;

  private categoriaService = inject(CategoriaService);
  private fb = inject(FormBuilder);
  private modalService = inject(NgbModal); // Inyectamos el servicio de modales

  ngOnInit(): void {
    this.cargarCategorias();
    
    this.categoriaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['']
    });
  }

  cargarCategorias(): void {
    this.categoriaService.listar().subscribe({
      next: (data) => {
        this.categorias = data;
        this.categoriaSeleccionada = null;
      },
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }

  seleccionarFila(categoria: Categoria): void {
    this.categoriaSeleccionada = categoria;
  }

  // Ahora recibe el template del HTML
  abrirModal(content: any): void {
    this.modoEdicion = false;
    this.categoriaForm.reset();
    this.modalService.open(content, { centered: true });
  }

  abrirModalEditar(content: any): void {
    if (this.categoriaSeleccionada) {
      this.modoEdicion = true;
      this.categoriaForm.patchValue({
        nombre: this.categoriaSeleccionada.nombre,
        descripcion: this.categoriaSeleccionada.descripcion
      });
      this.modalService.open(content, { centered: true });
    }
  }

  guardarCategoria(modal: NgbModalRef): void {
    if (this.categoriaForm.invalid) return;

    const datosFormulario = this.categoriaForm.value;

    if (this.modoEdicion && this.categoriaSeleccionada?.id) {
      this.categoriaService.actualizar(this.categoriaSeleccionada.id, datosFormulario).subscribe({
        next: () => {
          this.cargarCategorias();
          modal.close(); // Cerramos el modal usando la referencia
        },
        error: (err) => console.error('Error al actualizar', err)
      });
    } else {
      this.categoriaService.crear(datosFormulario).subscribe({
        next: () => {
          this.cargarCategorias();
          modal.close();
        },
        error: (err) => console.error('Error al crear', err)
      });
    }
  }

  eliminarCategoria(): void {
    if (this.categoriaSeleccionada?.id) {
      const confirmar = confirm(`¿Estás seguro de eliminar la categoría: ${this.categoriaSeleccionada.nombre}?`);
      if (confirmar) {
        this.categoriaService.eliminar(this.categoriaSeleccionada.id).subscribe({
          next: () => this.cargarCategorias(),
          error: (err) => {
            console.error('Error al eliminar', err);
            alert('No se puede eliminar esta categoría porque ya tiene libros asignados.');
          }
        });
      }
    }
  }
}