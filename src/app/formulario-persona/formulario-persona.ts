// src/app/components/formulario-persona/formulario-persona.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-formulario-persona',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './formulario-persona.html',
  styleUrl: './formulario-persona.css'
})
export class FormularioPersonaComponent {
  personaForm: FormGroup;
  mensajeSaludo: string = '';
  formularioEnviado: boolean = false;

  constructor(private fb: FormBuilder) {
    this.personaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)]],
      apellidos: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      edad: ['', [Validators.required, Validators.min(18), Validators.max(120)]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]]
    });
  }

  get nombre() {
    return this.personaForm.get('nombre');
  }

  get apellidos() {
    return this.personaForm.get('apellidos');
  }

  get email() {
    return this.personaForm.get('email');
  }

  get edad() {
    return this.personaForm.get('edad');
  }

  get telefono() {
    return this.personaForm.get('telefono');
  }

  saludar() {
    this.formularioEnviado = true;
    
    if (this.personaForm.valid) {
      const nombre = this.personaForm.get('nombre')?.value;
      this.mensajeSaludo = `¡Hola ${nombre}!`;
    } else {
      this.mensajeSaludo = '';
    }
  }

  limpiarFormulario() {
    this.personaForm.reset();
    this.mensajeSaludo = '';
    this.formularioEnviado = false;
  }
}