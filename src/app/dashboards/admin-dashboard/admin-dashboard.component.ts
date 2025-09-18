import { Component, inject, OnInit } from '@angular/core';
import { AdminService } from '../../services/admin';
import { CommonModule } from '@angular/common';

// Imports Material
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms'; // Importer FormsModule
import { MatInputModule } from '@angular/material/input'; // Importer MatInputModule
import { MatButtonModule } from '@angular/material/button'; // Importer MatButtonModule
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
    imports: [CommonModule, MatTableModule, MatSelectModule, MatCardModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  users: any[] = [];
  displayedColumns: string[] = ['id', 'prenom', 'nom', 'email', 'role'];
  roles = ['ETUDIANT', 'ENSEIGNANT', 'ADMIN'];
  // Objet pour le nouveau formulaire de création
  newUser = { prenom: '', nom: '', email: '', password: '', role: 'ETUDIANT' };

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.adminService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  onRoleChange(user: any, newRole: string): void {
    this.adminService.updateUserRole(user.id, newRole).subscribe(() => {
      // On peut ajouter une notification de succès ici
      console.log(`Rôle de ${user.prenom} mis à jour à ${newRole}`);
    });
  }

  // Méthode pour soumettre le formulaire de création
  onUserCreate(): void {
    this.adminService.createUser(this.newUser).subscribe(() => {
      this.loadUsers(); // Recharger la liste
      // Réinitialiser le formulaire
      this.newUser = { prenom: '', nom: '', email: '', password: '', role: 'ETUDIANT' };
    });
  }
}