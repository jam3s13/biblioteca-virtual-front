import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../data/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  cerrarSesion(): void {
    // Cerramos sesión borrando el token y devolviendo al usuario al login
    this.authService.cerrarSesion();
    this.router.navigate(['/login']);
  }
}