import { Injectable } from '@angular/core';

// Clave con la que guardaremos el token en el almacenamiento del navegador
const TOKEN_KEY = 'auth-token';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {

  constructor() { }

  // 1. Método para cerrar sesión (limpia todo)
  public signOut(): void {
    window.sessionStorage.clear();
  }

  // 2. Método para guardar el token (sobreescribe si ya existe uno)
  public saveToken(token: string): void {
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.setItem(TOKEN_KEY, token);
  }

  // 3. Método para obtener el token guardado
  public getToken(): string | null {
    return window.sessionStorage.getItem(TOKEN_KEY);
  }
  
  // Opcional: Método para verificar si hay una sesión activa
  public isLogged(): boolean {
    return this.getToken() !== null;
  }
}