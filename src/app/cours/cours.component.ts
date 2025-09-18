import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoursService } from '../services/cours';
import { FileService } from '../services/file';

// Imports Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-cours',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './cours.component.html',
  styleUrl: './cours.component.css'
})
export class CoursComponent implements OnInit {
  private coursService = inject(CoursService);
  private fileService = inject(FileService);
  coursList: any[] = [];
  newCours: any = { libelle: '', volumeHoraire: 0 };
  coursAEditerId: number | null = null;
  supportsMap: { [coursId: number]: any[] } = {};
  documentsPartagesMap: { [coursId: number]: any[] } = {};

  ngOnInit(): void {
    this.loadCours();
  }

  loadCours(): void {
    this.coursService.getCours().subscribe(data => {
      this.coursList = data;
    });
  }

  onSubmit(): void {
    if (this.coursAEditerId !== null) {
      this.coursService.updateCours(this.coursAEditerId, this.newCours).subscribe(() => this.resetForm());
    } else {
      this.coursService.createCours(this.newCours).subscribe(() => this.resetForm());
    }
  }

  chargerCoursPourModification(cours: any): void {
    this.coursAEditerId = cours.id;
    this.newCours = { ...cours };
  }

  deleteCours(id: number): void {
    this.coursService.deleteCours(id).subscribe(() => this.loadCours());
  }

  private resetForm(): void {
    this.loadCours();
    this.newCours = { libelle: '', volumeHoraire: 0 };
    this.coursAEditerId = null;
  }

  onFileSelected(event: any, coursId: number): void {
    const file: File = event.target.files[0];
    if (file) {
      this.coursService.uploadSupport(coursId, file).subscribe(() => {
        alert('Support uploadé avec succès !');
      });
    }
  }

  // Nouvelle méthode pour charger les supports d'un cours
  loadSupports(coursId: number): void {
    this.coursService.getSupportsForCours(coursId).subscribe(supports => {
      this.supportsMap[coursId] = supports;
    });
  }

  // Méthode pour uploader un document partagé
  onPartageFileSelected(event: any, coursId: number): void {
    const file: File = event.target.files[0];
    if (file) {
      this.coursService.uploadDocumentPartage(coursId, file).subscribe(() => {
        alert('Document partagé avec succès !');
        this.loadDocumentsPartages(coursId); // Recharger la liste
      });
    }
  }

  // Méthode pour charger les documents partagés
  loadDocumentsPartages(coursId: number): void {
    this.coursService.getDocumentsPartages(coursId).subscribe(docs => {
      this.documentsPartagesMap[coursId] = docs;
    });
  }
  // 3. NOUVELLE MÉTHODE POUR GÉRER LE TÉLÉCHARGEMENT
  downloadSupport(fileName: string): void {
    this.fileService.downloadFile(fileName).subscribe(blob => {
      // On crée une URL temporaire pour le fichier reçu (Blob)
      const url = window.URL.createObjectURL(blob);
      // On crée un lien <a> invisible pour déclencher le téléchargement
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName; // On donne le nom au fichier à télécharger
      document.body.appendChild(a);
      a.click(); // On simule le clic
      window.URL.revokeObjectURL(url); // On nettoie l'URL temporaire
      a.remove();
    });
  }
}