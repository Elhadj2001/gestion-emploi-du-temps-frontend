import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin';

// Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table'; // Import MatTableModule
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-admin-inscriptions',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatFormFieldModule,
    MatSelectModule, MatButtonModule, MatSnackBarModule, MatTableModule // Add MatTableModule
  ],
  templateUrl: './admin-inscriptions.component.html',
  styleUrl: './admin-inscriptions.component.css'
})
export class AdminInscriptionsComponent implements OnInit {
  private adminService = inject(AdminService);
  private snackBar = inject(MatSnackBar);

  etudiants: any[] = [];
  coursList: any[] = [];
  enrolledStudents: any[] = []; // New property for enrolled students
  displayedColumns: string[] = ['prenom', 'nom', 'email']; // Columns for the table

  selectedEtudiantId: number | null = null;
  selectedCoursId: number | null = null;

  ngOnInit(): void {
    this.adminService.getUsers().subscribe(users => {
      // On ne garde que les utilisateurs avec le rôle ETUDIANT
      this.etudiants = users.filter(u => u.role === 'ETUDIANT');
    });
    this.adminService.getCours().subscribe(cours => {
      this.coursList = cours;
    });
  }

  inscrire(): void {
    if (this.selectedCoursId && this.selectedEtudiantId) {
      this.adminService.inscrireEtudiant(this.selectedCoursId, this.selectedEtudiantId)
        .subscribe({
          next: () => {
            this.snackBar.open('Inscription réussie !', 'Fermer', { duration: 3000 });
            this.loadEnrolledStudents(this.selectedCoursId!); // Reload enrolled students for the selected course
          },
          error: (err) => this.snackBar.open('Erreur lors de l\'inscription', 'Fermer', { duration: 3000 })
        });
    }
  }

  onCoursSelectionChange(): void {
    if (this.selectedCoursId) {
      this.loadEnrolledStudents(this.selectedCoursId);
    } else {
      this.enrolledStudents = []; // Clear the list if no course is selected
    }
  }

  loadEnrolledStudents(courseId: number): void {
    this.adminService.getEnrolledStudents(courseId).subscribe(students => {
      this.enrolledStudents = students;
    });
  }
}
