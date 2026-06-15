import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegistroComponent } from './components/registro/registro.component'; // <-- NUEVO IMPORT
import { LibrosComponent } from './components/libros/libros.component';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { CategoriasComponent } from './components/categorias/categorias.component';

export const routes: Routes = [
  // 1. Rutas Públicas (Pantalla completa)
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent }, // <-- NUEVA RUTA REGISTRADA

  // 2. Grupo de Rutas Protegidas bajo el Cascarón
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    children: [
      { path: '', redirectTo: 'libros', pathMatch: 'full' },
      { path: 'libros', component: LibrosComponent },
      { path: 'categorias', component: CategoriasComponent },
    ]
  },

  // 3. Comodín
  { path: '**', redirectTo: 'login' }
];