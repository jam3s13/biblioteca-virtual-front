import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegistroComponent } from './components/registro/registro.component';
import { LibrosComponent } from './components/libros/libros.component';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { CategoriasComponent } from './components/categorias/categorias.component';

export const routes: Routes = [
  // Rutas Públicas 
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },

  // rutas protegidas
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    children: [
      { path: '', redirectTo: 'libros', pathMatch: 'full' },
      { path: 'libros', component: LibrosComponent },
      { path: 'categorias', component: CategoriasComponent },
    ]
  },

  { path: '**', redirectTo: 'login' }
];