import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CoursService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9000/api/cours';
  private partageApiUrl = 'http://localhost:9000/api/partage';

  getCours(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  createCours(cours: { libelle: string; volumeHoraire: number }): Observable<any> {
    return this.http.post<any>(this.apiUrl, cours);
  }

  updateCours(id: number, cours: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, cours);
  }

  deleteCours(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  uploadSupport(coursId: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.apiUrl}/${coursId}/upload`, formData);
  }

  getSupportsForCours(coursId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${coursId}/supports`);
  }

   getDocumentsPartages(coursId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.partageApiUrl}/cours/${coursId}`);
  }

  uploadDocumentPartage(coursId: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.partageApiUrl}/cours/${coursId}/upload`, formData);
  }
}