import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin';

// Imports Material
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';


@Component({
  selector: 'app-enseignants',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule
  ],
  templateUrl: './enseignants.component.html',
  styleUrl: './enseignants.component.css'
})
export class EnseignantsComponent implements OnInit {
  // NOTE : On utilise AdminService car la gestion des utilisateurs est une tâche admin
  private adminService = inject(AdminService);
  
  usersList: any[] = [];
  enseignantsList: any[] = [];
  
  newUser: any = { prenom: '', nom: '', email: '', motDePasse: '', role: 'ENSEIGNANT' };
  userAEditerId: number | null = null;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.adminService.getUsers().subscribe(data => {
      this.usersList = data;
      // On filtre pour n'afficher que les enseignants dans la liste principale
      this.enseignantsList = data.filter(u => u.role === 'ENSEIGNANT');
    });
  }

  onSubmit(): void {
    if (this.userAEditerId !== null) {
      // La logique de modification du rôle est déjà sur le dashboard admin principal,
      // mais on pourrait l'ajouter ici aussi si nécessaire. On se concentre sur la création.
      this.resetForm();
    } else {
      this.adminService.createUser(this.newUser).subscribe(() => {
        this.resetForm();
      });
    }
  }

  // La modification et la suppression se font via le dashboard admin pour centraliser la gestion.
  // On pourrait ajouter ici des méthodes deleteUser, etc. si on le souhaitait.

  private resetForm(): void {
    this.loadUsers();
    this.newUser = { prenom: '', nom: '', email: '', motDePasse: '', role: 'ENSEIGNANT' };
    this.userAEditerId = null;
  }
}