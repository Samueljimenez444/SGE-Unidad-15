import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TablaPersonas } from './tabla-personas/tabla-personas';
import { FormularioPersonas } from './formulario-personas/formulario-personas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TablaPersonas,FormularioPersonas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Ejercicio1');
}
