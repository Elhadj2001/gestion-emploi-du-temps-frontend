import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';
// Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatSnackBarModule
  ],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.css' // On va réutiliser le même style que le login
})
export class InscriptionComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  registerData = { prenom: '', nom: '', email: '', password: '' };

  onSubmit(): void {
    this.authService.register(this.registerData).subscribe({
      next: () => {
        this.snackBar.open('Inscription réussie ! Vous pouvez maintenant vous connecter.', 'Fermer', { duration: 5000 });
        this.router.navigate(['/login']);
      },
      error: (err) => this.snackBar.open('Erreur : ' + err.error, 'Fermer', { duration: 5000 })
    });
  }
}