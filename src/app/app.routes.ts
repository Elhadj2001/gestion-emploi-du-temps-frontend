import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { InscriptionComponent } from './inscription/inscription.component';

import { AdminDashboardComponent } from './dashboards/admin-dashboard/admin-dashboard.component';
// CORRECTION : L'importation pour le dashboard enseignant doit venir du bon fichier
import { EnseignantDashboardComponent } from './dashboards/enseignant-dashboard/enseignant-dashboard.component';
import { EtudiantDashboardComponent } from './dashboards/etudiant-dashboard/etudiant-dashboard.component';

import { SallesComponent } from './salles/salles.component';
import { CoursComponent } from './cours/cours.component';
// L'importation pour la page de gestion admin est correcte
import { EnseignantsComponent } from './enseignants/enseignants.component';
import { AdminInscriptionsComponent } from './admin-inscriptions/admin-inscriptions.component';
import { AdminAbsencesComponent } from './admin-absences/admin-absences.component';
import { EmploiDuTempsComponent } from './emploi-du-temps/emploi-du-temps.component';

import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'inscription', component: InscriptionComponent },

  // --- Routes des Dashboards ---
  { path: 'admin/dashboard', component: AdminDashboardComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
  { path: 'enseignant/dashboard', component: EnseignantDashboardComponent, canActivate: [roleGuard], data: { roles: ['ENSEIGNANT', 'ADMIN'] } },
  { path: 'etudiant/dashboard', component: EtudiantDashboardComponent, canActivate: [roleGuard], data: { roles: ['ETUDIANT', 'ADMIN'] } },

  // --- Routes de Gestion (pour l'Admin) ---
  { path: 'admin/salles', component: SallesComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
  { path: 'admin/cours', component: CoursComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
  // CORRECTION : La route pour la gestion des enseignants est correcte
  { path: 'admin/enseignants', component: EnseignantsComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
  { path: 'admin/inscriptions', component: AdminInscriptionsComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
  { path: 'admin/absences', component: AdminAbsencesComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
  { path: 'admin/emploi-du-temps', component: EmploiDuTempsComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
  
  // --- Redirections ---
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];