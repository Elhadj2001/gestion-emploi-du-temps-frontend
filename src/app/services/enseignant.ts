import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth'; // Import AuthService

@Injectable({
  providedIn: 'root'
})
export class EnseignantService {
  private http = inject(HttpClient);
  private authService = inject(AuthService); // Inject AuthService
  private enseignantApiUrl = 'http://localhost:9000/api/utilisateurs'; // Change URL
  private presenceApiUrl = 'http://localhost:9000/api/presence';

  getMesSeances(): Observable<any[]> {
    const userId = this.authService.getUserId(); // Get user ID
    if (!userId) {
      // Handle case where user ID is not available (e.g., not logged in)
      // You might want to throw an error, redirect to login, or return an empty observable
      console.error('User ID not found. Cannot fetch seances.');
      return new Observable<any[]>(); // Return an empty observable
    }
    return this.http.get<any[]>(`${this.enseignantApiUrl}/${userId}/mes-seances`);
  }

  getEtudiantsPourSeance(seanceId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.presenceApiUrl}/seance/${seanceId}/etudiants`);
  }

  savePresence(seanceId: number, presences: any[]): Observable<any> {
    return this.http.post(`${this.presenceApiUrl}/seance/${seanceId}`, presences, { responseType: 'text' });
  }
}