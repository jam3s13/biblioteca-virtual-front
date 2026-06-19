import { Injectable } from '@angular/core';

const TOKEN_KEY = 'auth-token';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {

  constructor() { }

  // Método para cerrar sesión 
  public signOut(): void {
    window.sessionStorage.clear();
  }

  // Método para guardar el token (sobreescribe si ya existe uno)
  public saveToken(token: string): void {
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.setItem(TOKEN_KEY, token);
  }

  // Método para obtener el token guardado
  public getToken(): string | null {
    return window.sessionStorage.getItem(TOKEN_KEY);
  }
  
  // Método para verificar si hay una sesión activa
  public isLogged(): boolean {
    return this.getToken() !== null;
  }
}