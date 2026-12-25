import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Formulario } from './pages/formulario/formulario';
import { Lista } from './pages/lista/lista';

export const routes: Routes = [
  { path: '', component: Dashboard, title: 'Panel de inicio - RescuePet' },
  { path: 'reportar', component: Formulario, title: 'Reportar caso - RescuePet' },
  { path: 'rescates', component: Lista, title: 'Lista de rescates - RescuePet' },
  { path: 'rescates/:id/editar', component: Formulario, title: 'Editar caso - RescuePet' },
  { path: '**', redirectTo: '' },
];
