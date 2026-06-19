import { Component } from '@angular/core';
import { DiagnosticoComponent } from './shared/components/diagnostico/diagnostico.component';
import { RouterOutlet } from '@angular/router'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'biblioteca-virtual-front';
}