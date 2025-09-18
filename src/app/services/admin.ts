import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9000/api';

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/users`);
  }

  updateUserRole(userId: number, role: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/admin/users/${userId}/role`, { role });
  }

  getCours(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/cours`);
  }

  inscrireEtudiant(coursId: number, etudiantId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/cours/${coursId}/inscrire/${etudiantId}`, {}, { responseType: 'text' });
  }

  getEnrolledStudents(courseId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/cours/${courseId}/etudiants`);
  }

  getAbsencesEtudiant(etudiantId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/etudiants/${etudiantId}/absences`);
  }

  createUser(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin/users`, userData);
  }
}