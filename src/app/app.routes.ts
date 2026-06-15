import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { LibrosComponent } from './components/libros/libros.component';

// NUEVO: Importamos el Layout Base que creamos en la Fase 1
// (Asegúrate de que la ruta relativa coincida con tu estructura de carpetas)
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { CategoriasComponent } from './components/categorias/categorias.component';


export const routes: Routes = [
  // 1. Rutas Públicas (Pantalla completa)
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },

  // 2. NUEVO: Grupo de Rutas Protegidas bajo el Cascarón (Layout Tipo AdminLTE)
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    children: [
      // Si el usuario entra a '/dashboard', lo redirigimos automáticamente a los libros
      { path: '', redirectTo: 'libros', pathMatch: 'full' },
      
      // Aquí se renderiza tu componente actual de libros DENTRO del layout
      { path: 'libros', component: LibrosComponent },

      { path: 'categorias', component: CategoriasComponent },
      
      // Aquí más adelante engancharemos las nuevas pantallas sin alterar el diseño:
      // { path: 'categorias', component: CategoriasComponent },
      // { path: 'reservas', component: ReservasComponent }
    ]
  },

  // 3. Comodín: Cualquier ruta inválida o inexistente redirige al Login
  { path: '**', redirectTo: 'login' }
];