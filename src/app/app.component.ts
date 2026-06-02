// src/app/app.component.ts
import { Component } from '@angular/core';
import { DiagnosticoComponent } from './shared/components/diagnostico/diagnostico.component';
import { RouterOutlet } from '@angular/router'; // 1. Agrega esta importación

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // 2. Agrega RouterOutlet aquí adentro
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'biblioteca-virtual-front';
}