import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth'; // Import AuthService

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {
  private http = inject(HttpClient);
  private authService = inject(AuthService); // Inject AuthService
  private etudiantApiUrl = 'http://localhost:9000/api/utilisateurs'; // Change URL

  getMonTableauDeBord(): Observable<any> {
    const userId = this.authService.getUserId(); // Get user ID
    if (!userId) {
      // Handle case where user ID is not available (e.g., not logged in)
      console.error('User ID not found. Cannot fetch dashboard data.');
      return new Observable<any>(); // Return an empty observable
    }
    return this.http.get<any>(`${this.etudiantApiUrl}/${userId}/mon-tableau-de-bord`);
  }
}