import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmploiDuTempsService } from '../services/emploi-du-temps';

// Imports Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-emploi-du-temps',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatSelectModule, MatTableModule, MatIconModule
  ],
  templateUrl: './emploi-du-temps.component.html',
  styleUrl: './emploi-du-temps.component.css'
})
export class EmploiDuTempsComponent implements OnInit {
  private edtService = inject(EmploiDuTempsService);

  // Pour les listes des menus déroulants
  coursList: any[] = [];
  enseignantsList: any[] = [];
  sallesList: any[] = [];

  // Pour le tableau des séances
  seances: any[] = [];
  displayedColumns: string[] = ['jour', 'heures', 'cours', 'enseignant', 'salle', 'actions'];

  // Pour le formulaire
  newSeance: any = {
    jour: '', heureDebut: '', heureFin: '',
    coursId: null, enseignantId: null, salleId: null
  };

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.edtService.getCours().subscribe(data => this.coursList = data);
    this.edtService.getEnseignants().subscribe(data => this.enseignantsList = data);
    this.edtService.getSalles().subscribe(data => this.sallesList = data);
    this.loadSeances();
  }

  loadSeances(): void {
    this.edtService.getSeances().subscribe(data => this.seances = data);
  }

  onSubmit(): void {
    this.edtService.createSeance(this.newSeance).subscribe(() => {
      this.loadSeances();
      // Réinitialiser le formulaire
      this.newSeance = { jour: '', heureDebut: '', heureFin: '', coursId: null, enseignantId: null, salleId: null };
    });
  }
  // NOUVELLE MÉTHODE
  deleteSeance(id: number): void {
    this.edtService.deleteSeance(id).subscribe(() => {
      this.loadSeances(); // On recharge la liste après suppression
    });
  }
}