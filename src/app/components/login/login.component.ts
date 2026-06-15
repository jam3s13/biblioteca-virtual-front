import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; // <-- Añadido RouterLink
import { AuthService } from '../../data/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], // <-- Incluido aquí
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {
  formulario!: FormGroup;
  mensajeError = '';

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    // El formulario ahora solo pide lo estrictamente necesario para el Login
    this.formulario = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      contrasena: ['', [Validators.required]]
    });
  }

  enviarFormulario(): void {
    if (this.formulario.invalid) return;

    const { correo, contrasena } = this.formulario.value;

    this.authService.iniciarSesion(correo, contrasena).subscribe({
      next: () => {
        this.router.navigate(['/dashboard/libros']);
      },
      error: () => {
        this.mensajeError = 'Credenciales incorrectas. Inténtalo de nuevo.';
      }
    });
  }
}