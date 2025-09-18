import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
// 1. IMPORTER RouterOutlet ET RouterLink
import { RouterOutlet, RouterLink } from '@angular/router';

import { AuthService } from './services/auth';

// Imports Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. AJOUTER RouterLink À LA LISTE DES IMPORTS
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink, // <-- La pièce manquante !
    MatToolbarModule,
    MatButtonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'frontend-emploi-du-temps';
  authService = inject(AuthService);

  logout(): void {
    this.authService.logout();
  }
}