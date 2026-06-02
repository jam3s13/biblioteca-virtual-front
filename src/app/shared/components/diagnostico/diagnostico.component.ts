// src/app/shared/components/diagnostico/diagnostico.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

// Importamos nuestras interfaces recién creadas para validarlas en caliente
import { Libro } from '../../../data/interfaces/libro.interface';
import { Reserva } from '../../../data/interfaces/reserva.interface';

import { LibroService } from '../../../data/services/libro.service';
import { AuthService } from '../../../data/services/auth.service';

@Component({
  selector: 'app-diagnostico',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; font-family: sans-serif; border: 2px solid #ccc; border-radius: 8px; margin: 20px;">
      <h2>⚙️ Panel de Diagnóstico 3.1 - Prueba de Login</h2>
      <hr>
      <p><strong>URL del Backend:</strong> <code>{{ apiUrl }}</code></p>
      
      <div style="margin-top: 15px; padding: 10px; background-color: #e8f4f8; border-left: 5px solid #007bff;">
        <strong>Estado de Inyección:</strong> Todos los servicios inyectados correctamente.
      </div>
      
      <div style="margin-top: 15px; padding: 10px; background-color: #d4edda; border-left: 5px solid #28a745;">
        <strong>Respuesta del Login (Spring Boot):</strong> {{ mensajeLogin }}
      </div>
      
      <button 
        (click)="simularLogin()" 
        style="margin-top: 15px; padding: 10px 20px; background-color: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">
        Simular Inicio de Sesión
      </button>
    </div>
  `
})
export class DiagnosticoComponent implements OnInit {
  apiUrl: string = environment.apiUrl;
  mensajeLogin: string = 'Esperando acción... Haz clic en el botón azul.';

  // 2. Inyectamos ambos servicios
  constructor(
    private libroService: LibroService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Ya no llamamos a los libros al inicio para concentrarnos en el login
  }

  simularLogin(): void {
    this.mensajeLogin = 'Enviando credenciales a Spring Boot...';
    
    // 3. CAMBIA ESTOS DATOS por un correo y contraseña reales de tu tabla de PostgreSQL
    const correoPrueba = 'admin1@biblioteca.com'; 
    const passwordPrueba = 'james123';

    this.authService.iniciarSesion(correoPrueba, passwordPrueba).subscribe({
      next: (respuesta) => {
        this.mensajeLogin = '✔ ¡Éxito! Token recibido. Revisa tu Local Storage ahora.';
        console.log('Token capturado:', respuesta.token);
      },
      error: (err) => {
        if (err.status === 403 || err.status === 401) {
          this.mensajeLogin = '❌ Error de credenciales: Correo o contraseña incorrectos.';
        } else {
          this.mensajeLogin = `❌ Error del servidor: HTTP ${err.status}`;
        }
        console.error(err);
      }
    });
  }
}