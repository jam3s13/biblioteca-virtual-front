import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { Router } from '@angular/router';

// Importación de tu servicio y la interfaz de respuesta
import { AuthService, AuthResponse } from '../../data/services/auth.service'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // NUEVO: Cambiamos FormsModule por ReactiveFormsModule
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'] // O .css dependiendo de tu configuración
})
export class LoginComponent implements OnInit {
  
  // NUEVO: Definición del grupo del formulario reactivo
  loginForm!: FormGroup;
  
  isLoginFailed = false;
  errorMessage = '';

  // NUEVO: Uso de inject() para mantener consistencia con el diseño moderno de tu LibrosComponent
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    // NUEVO: Inicialización y definición de validaciones en TypeScript
    this.loginForm = this.fb.group({
      correo: ['', [Validators.required, Validators.email]], // Obligatorio y con formato de correo válido
      contrasena: ['', [Validators.required, Validators.minLength(4)]] // Obligatorio
    });
  }

  onSubmit(): void {
    // Si el formulario no pasa las validaciones en pantalla, bloqueamos el envío
    if (this.loginForm.invalid) {
      return;
    }

    // NUEVO: Extraemos los valores de manera limpia desde el formulario reactivo
    const { correo, contrasena } = this.loginForm.value;

    this.authService.iniciarSesion(correo, contrasena).subscribe({
      next: (data: AuthResponse) => {
        this.isLoginFailed = false;
        console.log('¡Acceso concedido! Token guardado.');
        
        // Redirigimos al catálogo de libros
        this.router.navigate(['/dashboard/libros']);
      },
      error: (err: any) => {
        console.error('Error en el login', err);
        this.errorMessage = 'Credenciales incorrectas o usuario no registrado.';
        this.isLoginFailed = true;
      }
    });
  }
}