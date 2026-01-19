// src/app/components/formulario-persona/formulario-persona.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-formulario-persona',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './formulario-persona.html',
  styleUrl: './formulario-persona.css'
})
export class FormularioPersonaComponent {
  formulario: FormGroup;
  mensajeSaludo: string = '';
  formularioEnviado: boolean = false;

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(4)]],
      apellidos: ['', [Validators.required]]
    });
  }

  saluda() {
    this.formularioEnviado = true;

    if (this.formulario.valid) {
      const nombre = this.formulario.get('nombre')?.value;
      this.mensajeSaludo = `¡Hola ${nombre}!`;
    } else {
      this.mensajeSaludo = '';
    }
  }
}