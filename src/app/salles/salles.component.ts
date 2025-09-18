import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalleService } from '../services/salle';
import { FormsModule } from '@angular/forms';

// 1. IMPORTER LES MODULES ANGULAR MATERIAL
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-salles',
  standalone: true,
  // 2. AJOUTER LES MODULES À LA LISTE DES IMPORTS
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
  templateUrl: './salles.component.html',
  styleUrl: './salles.component.css'
})
export class SallesComponent implements OnInit {
  // Le reste de ta logique TypeScript ne change pas
  private salleService = inject(SalleService);
  salles: any[] = [];
  newSalle: any = { nom: '', capacite: 0 };
  salleAEditerId: number | null = null;

  ngOnInit(): void {
    this.loadSalles();
  }

  loadSalles(): void {
    this.salleService.getSalles().subscribe(data => {
      this.salles = data;
    });
  }

  onSubmit(): void {
    if (this.salleAEditerId !== null) {
      this.salleService.updateSalle(this.salleAEditerId, this.newSalle).subscribe(() => {
        this.resetForm();
      });
    } else {
      this.salleService.createSalle(this.newSalle).subscribe(() => {
        this.resetForm();
      });
    }
  }

  chargerSallePourModification(salle: any): void {
    this.salleAEditerId = salle.id;
    this.newSalle = { ...salle };
  }

  deleteSalle(id: number): void {
    this.salleService.deleteSalle(id).subscribe(() => {
      this.loadSalles();
    });
  }

  private resetForm(): void {
    this.loadSalles();
    this.newSalle = { nom: '', capacite: 0 };
    this.salleAEditerId = null;
  }
}