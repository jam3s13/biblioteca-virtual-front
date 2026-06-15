import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // Necesario para los enlaces [routerLink]
import { AuthService } from '../../data/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent implements OnInit {
  esAdmin: boolean = false;
  private authService = inject(AuthService);

  ngOnInit(): void {
    // Leemos el rol dinámicamente desde el token
    this.esAdmin = this.authService.esAdministrador();
  }
}