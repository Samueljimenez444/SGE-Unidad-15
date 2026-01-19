// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { TablaPersonasComponent } from './tabla-personas/tabla-personas';
import { FormularioPersonaComponent } from './formulario-persona/formulario-persona';

export const routes: Routes = [
  { path: '', redirectTo: '/tabla-personas', pathMatch: 'full' },
  { path: 'tabla-personas', component: TablaPersonasComponent },
  { path: 'formulario-persona', component: FormularioPersonaComponent }
];