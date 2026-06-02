import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';

// Asegúrate de que la ruta sea correcta. Si auth.service está en src/app/services/, esta ruta es correcta:
import { AuthService, AuthResponse } from '../../data/services/auth.service'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './login.component.html',
  // styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
  // Objeto para capturar lo que el usuario escribe
  form: any = { correo: '', contrasena: '' };
  
  isLoginFailed = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    // 1. Usamos iniciarSesion (como está en tu AuthService) en lugar de login
    this.authService.iniciarSesion(this.form.correo, this.form.contrasena).subscribe({
      
      // 2. Definimos el tipo de 'data' como AuthResponse para quitar el error TS7006
      next: (data: AuthResponse) => {
        // IMPORTANTE: Tu AuthService ya se encarga de guardar el token en el localStorage.
        // No necesitas hacerlo manualmente aquí.
        
        this.isLoginFailed = false;
        console.log('¡Acceso concedido! Token guardado.');
        
        // Redirigimos al usuario a la página principal
        this.router.navigate(['/libros']); 
      },
      
      // 3. Definimos el tipo de 'err' como 'any' para quitar el error TS7006
      error: (err: any) => {
        console.error('Error en el login', err);
        this.errorMessage = 'Credenciales incorrectas. Inténtalo de nuevo.';
        this.isLoginFailed = true;
      }
    });
  }
}