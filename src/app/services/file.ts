import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FileService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9000/api/files';

  downloadFile(fileName: string): Observable<Blob> {
    // On demande à HttpClient de nous retourner le fichier sous forme de "Blob"
    return this.http.get(`${this.apiUrl}/${fileName}`, {
      responseType: 'blob'
    });
  }
}