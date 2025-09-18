import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = 'http://localhost:9000/api/auth';

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/connexion`, credentials).pipe(
      tap(response => {
        const token = response.token;
        localStorage.setItem('token', token);
        const decodedToken: any = jwtDecode(token);
        const userRole = decodedToken.role;
        const userId = decodedToken.id; // Extract user ID
        localStorage.setItem('userRole', userRole);
        localStorage.setItem('userId', userId); // Store user ID

        switch (userRole) {
          case 'ADMIN': this.router.navigate(['/admin/dashboard']); break;
          case 'ENSEIGNANT': this.router.navigate(['/enseignant/dashboard']); break;
          case 'ETUDIANT': this.router.navigate(['/etudiant/dashboard']); break;
          default: this.router.navigate(['/']); break;
        }
      })
    );
  }

  register(userInfo: any): Observable<any> {
    // CORRECTION : On spécifie simplement que la réponse attendue est du texte,
    // car le backend renvoie un simple message de succès.
    return this.http.post(`${this.apiUrl}/inscription`, userInfo, { responseType: 'text' });
  }
  
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUserRole(): string | null {
    return localStorage.getItem('userRole');
  }

  getUserId(): string | null { // New method to get user ID
    return localStorage.getItem('userId');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole'); // Keep this, it's good practice to clear all related items
    localStorage.removeItem('userId'); // Clear user ID on logout
    this.router.navigate(['/login']);
  }
}