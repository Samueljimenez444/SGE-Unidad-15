// src/app/components/tabla-personas/tabla-personas.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Persona } from '../models/entities/Persona';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tabla-personas',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    MatSliderModule,
    MatCardModule,
    MatChipsModule,
    MatButtonModule,
    FormsModule
  ],
  templateUrl: './tabla-personas.html',
  styleUrl: './tabla-personas.css'
})
export class TablaPersonasComponent {
  personas: Persona[] = [
    { id: 1, nombre: 'Juan', apellidos: 'García López', email: 'juan@email.com', edad: 25, telefono: '600123456' },
    { id: 2, nombre: 'María', apellidos: 'Martínez Ruiz', email: 'maria@email.com', edad: 30, telefono: '600234567' },
    { id: 3, nombre: 'Pedro', apellidos: 'Sánchez Pérez', email: 'pedro@email.com', edad: 28, telefono: '600345678' }
  ];

  // Propiedades para los componentes de Material
  selectedOption: string = 'opcion1';
  sliderValue: number = 50;
  isLoading: boolean = true;

  constructor() {
    // Simular carga después de 3 segundos
    setTimeout(() => {
      this.isLoading = false;
    }, 3000);
  }
}