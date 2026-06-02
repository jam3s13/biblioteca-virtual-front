import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
// Aquí luego importarás el de Libros: 
// import { LibrosComponent } from './components/libros/libros.component';
import { LibrosComponent } from './components/libros/libros.component';
export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  }, // Si entran a la raíz, los manda al login
  { 
    path: 'login', 
    component: LoginComponent 
  },
  // { path: 'libros', component: LibrosComponent } <-- Esto lo descomentarás cuando crees la página de libros
{ 
    path: 'libros', 
    component: LibrosComponent 
  }

];