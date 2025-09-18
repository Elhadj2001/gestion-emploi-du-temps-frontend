import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EtudiantService } from '../../services/etudiant';
import { CoursService } from '../../services/cours';
import { FileService } from '../../services/file';

// Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-etudiant-dashboard', // Nom du sélecteur mis à jour pour la cohérence
  standalone: true,
  imports: [CommonModule, MatCardModule, MatListModule, MatTableModule, MatIconModule, MatButtonModule],
  templateUrl: './etudiant-dashboard.component.html',
  styleUrl: './etudiant-dashboard.component.css'
})
export class EtudiantDashboardComponent implements OnInit {
  private etudiantService = inject(EtudiantService);
  private coursService = inject(CoursService);
  private fileService = inject(FileService);

  mesCours: any[] = [];
  mesSeances: any[] = [];
  displayedColumns: string[] = ['jour', 'heures', 'cours', 'enseignant', 'salle'];

  supportsMap: { [coursId: number]: any[] } = {};

  ngOnInit(): void {
    this.etudiantService.getMonTableauDeBord().subscribe(data => {
      this.mesCours = data.coursInscrits;
      this.mesSeances = data.seances;
    });
  }

  loadSupports(coursId: number): void {
    this.coursService.getSupportsForCours(coursId).subscribe(supports => {
      this.supportsMap[coursId] = supports;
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
}