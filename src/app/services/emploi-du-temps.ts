import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmploiDuTempsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9000/api';

  getCours(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/cours`);
  }

  getEnseignants(): Observable<any[]> {
    // CORRECTION : On utilise la nouvelle route plus propre et cohérente
    return this.http.get<any[]>(`${this.apiUrl}/utilisateurs`, { params: { role: 'ENSEIGNANT' } });
  }

  getSalles(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/salles`);
  }

  getSeances(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/seances`);
  }

  createSeance(seanceData: any): Observable<any> {
    const params = new HttpParams()
      .set('coursId', seanceData.coursId)
      .set('enseignantId', seanceData.enseignantId)
      .set('salleId', seanceData.salleId);

    const body = {
      jour: seanceData.jour,
      heureDebut: seanceData.heureDebut,
      heureFin: seanceData.heureFin
    };

    return this.http.post<any>(`${this.apiUrl}/seances`, body, { params });
  }

  deleteSeance(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/seances/${id}`);
  }
}