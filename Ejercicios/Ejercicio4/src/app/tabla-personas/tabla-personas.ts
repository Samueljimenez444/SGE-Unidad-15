// src/app/components/tabla-personas/tabla-personas.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Persona } from '../models/entities/Persona';

@Component({
  selector: 'app-tabla-personas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tabla-personas.html',
  styleUrl: './tabla-personas.css'
})
export class TablaPersonasComponent {
  personas: Persona[] = [
    { id: 1, nombre: 'Juan', apellidos: 'García López', email: 'juan@email.com', edad: 25, telefono: '600123456' },
    { id: 2, nombre: 'María', apellidos: 'Martínez Ruiz', email: 'maria@email.com', edad: 30, telefono: '600234567' },
    { id: 3, nombre: 'Pedro', apellidos: 'Sánchez Pérez', email: 'pedro@email.com', edad: 28, telefono: '600345678' }
  ];
}