import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnseignantService } from '../../services/enseignant';
import { CoursService } from '../../services/cours';
import { FileService } from '../../services/file';

// Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-enseignant-dashboard',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatFormFieldModule,
    MatSelectModule, MatListModule, MatRadioModule, MatButtonModule, MatSnackBarModule, MatIconModule
  ],
  templateUrl: './enseignant-dashboard.component.html',
  styleUrl: './enseignant-dashboard.component.css'
})
export class EnseignantDashboardComponent implements OnInit {
  private enseignantService = inject(EnseignantService);
  private coursService = inject(CoursService);
  private fileService = inject(FileService);
  private snackBar = inject(MatSnackBar);

  mesSeances: any[] = [];
  mesCours: any[] = [];
  etudiants: any[] = [];
  selectedSeance: any = null;
  presences: { [etudiantId: number]: string } = {};

  supportsMap: { [coursId: number]: any[] } = {};
  documentsPartagesMap: { [coursId: number]: any[] } = {};

  ngOnInit(): void {
    this.enseignantService.getMesSeances().subscribe(data => {
      this.mesSeances = data;
      const coursMap = new Map();
      data.forEach(seance => {
        if (!coursMap.has(seance.cours.id)) {
          coursMap.set(seance.cours.id, seance.cours);
        }
      });
      this.mesCours = Array.from(coursMap.values());
    });
  }

  chargerFeuillePresence(): void {
    if (!this.selectedSeance) return;
    this.enseignantService.getEtudiantsPourSeance(this.selectedSeance.id).subscribe(etudiants => {
      this.etudiants = etudiants;
      this.presences = {};
      this.etudiants.forEach(etudiant => {
        this.presences[etudiant.id] = 'PRESENT';
      });
    });
  }

  sauvegarder(): void {
    const payload = this.etudiants.map(etudiant => ({
      seance: { id: this.selectedSeance.id },
      etudiant: { id: etudiant.id },
      statut: this.presences[etudiant.id]
    }));

    this.enseignantService.savePresence(this.selectedSeance.id, payload).subscribe(() => {
      this.snackBar.open('Feuille de présence enregistrée !', 'Fermer', { duration: 3000 });
    });
  }

  loadSupports(coursId: number): void {
    this.coursService.getSupportsForCours(coursId).subscribe(supports => {
      this.supportsMap[coursId] = supports;
    });
  }

  loadDocumentsPartages(coursId: number): void {
    this.coursService.getDocumentsPartages(coursId).subscribe(docs => {
      this.documentsPartagesMap[coursId] = docs;
    });
  }

  downloadSupport(fileName: string): void {
    this.fileService.downloadFile(fileName).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    });
  }

  onPartageFileSelected(event: any, coursId: number): void {
    const file: File = event.target.files[0];
    if (file) {
      this.coursService.uploadDocumentPartage(coursId, file).subscribe(() => {
        this.snackBar.open('Document partagé avec succès !', 'Fermer', { duration: 3000 });
        this.loadDocumentsPartages(coursId);
      });
    }
  }
}