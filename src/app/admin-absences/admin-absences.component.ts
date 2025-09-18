import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../services/admin';

// Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { FormsModule } from '@angular/forms'; // 1. IMPORTER FormsModule

@Component({
  selector: 'app-admin-absences',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatSelectModule, MatListModule],
  templateUrl: './admin-absences.component.html',
  styleUrl: './admin-absences.component.css'
})
export class AdminAbsencesComponent implements OnInit {
  private adminService = inject(AdminService);
  etudiants: any[] = [];
  selectedEtudiantId: number | null = null;
  absencesParCours: any = {};
  seuilAbsences = 4;

  ngOnInit(): void {
    this.adminService.getUsers().subscribe(users => {
      this.etudiants = users.filter(u => u.role === 'ETUDIANT');
    });
  }

  chargerAbsences(): void {
    if (!this.selectedEtudiantId) return;
    this.adminService.getAbsencesEtudiant(this.selectedEtudiantId).subscribe(absences => {
      // On regroupe les absences par cours
      this.absencesParCours = absences.reduce((acc, absence) => {
        const coursId = absence.seance.cours.id;
        const coursLibelle = absence.seance.cours.libelle;
        if (!acc[coursLibelle]) {
          acc[coursLibelle] = 0;
        }
        acc[coursLibelle]++;
        return acc;
      }, {});
    });
  }

  // Pour convertir l'objet en tableau pour le HTML
  getAbsencesArray(): any[] {
    return Object.keys(this.absencesParCours).map(key => ({
      libelle: key,
      total: this.absencesParCours[key]
    }));
  }
}