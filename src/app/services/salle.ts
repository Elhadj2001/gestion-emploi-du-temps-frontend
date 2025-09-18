import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SalleService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9000/api/salles';

  getSalles(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // NOUVELLE MÉTHODE POUR CRÉER UNE SALLE
  createSalle(salle: { nom: string; capacite: number }): Observable<any> {
    return this.http.post<any>(this.apiUrl, salle);
  }

  // NOUVELLE MÉTHODE POUR METTRE À JOUR UNE SALLE
  updateSalle(id: number, salle: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, salle);
  }

  // NOUVELLE MÉTHODE POUR SUPPRIMER UNE SALLE
  deleteSalle(id: number): Observable<void> {
    // On construit l'URL avec l'ID, ex: http://localhost:9000/api/salles/5
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}