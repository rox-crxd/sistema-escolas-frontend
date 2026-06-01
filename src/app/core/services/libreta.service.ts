import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LibretaResponse } from '../models/libreta.model';
import { Trimestre } from '../models/nota.model';

@Injectable({ providedIn: 'root' })
export class LibretaService {

  private readonly API = 'http://localhost:8080/api/libreta';

  constructor(private http: HttpClient) {}

  completa(alumnoId: number,
           anioEscolar: string): Observable<LibretaResponse> {
    return this.http.get<LibretaResponse>(`${this.API}/${alumnoId}`,
      { params: new HttpParams()
          .set('anioEscolar', anioEscolar) });
  }

  porTrimestre(alumnoId: number, anioEscolar: string,
               trimestre: Trimestre): Observable<LibretaResponse> {
    return this.http.get<LibretaResponse>(
      `${this.API}/${alumnoId}/trimestre/${trimestre}`,
      { params: new HttpParams()
          .set('anioEscolar', anioEscolar) });
  }

  descargarPdf(alumnoId: number,
               anioEscolar: string): Observable<Blob> {
    return this.http.get(`${this.API}/${alumnoId}/pdf`,
      { params: new HttpParams().set('anioEscolar', anioEscolar),
        responseType: 'blob' });
  }

  descargarPdfTrimestre(alumnoId: number, anioEscolar: string,
                        trimestre: Trimestre): Observable<Blob> {
    return this.http.get(
      `${this.API}/${alumnoId}/pdf/trimestre/${trimestre}`,
      { params: new HttpParams().set('anioEscolar', anioEscolar),
        responseType: 'blob' });
  }
}