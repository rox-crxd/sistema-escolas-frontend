import { Injectable } from "@angular/core";
import {HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Asistencia, AsistenciaRequest } from "../models/asistencia.model";

@Injectable({providedIn: 'root'})
export class AsistenciaService {

    private readonly API = "http://localhost:8080/api/asistencia";

    constructor(private http: HttpClient) {}

    porAlumno(alumnoId: number): Observable<Asistencia[]> {
        return this.http.get<Asistencia[]>(`${this.API}/alumno/${alumnoId}`);
    }

    porFecha(fecha: string): Observable<Asistencia[]> {
        return this.http.get<Asistencia[]>(`${this.API}/fecha`,
      { params: new HttpParams().set('fecha', fecha) });
    }

    registrar(data: AsistenciaRequest): Observable<Asistencia> {
        return this.http.post<Asistencia>(this.API, data);
    }

    actualizar(id: number, data: AsistenciaRequest): Observable<Asistencia> {
        return this.http.put<Asistencia>(`${this.API}/${id}`, data);
    }

    eliminar(id: number): Observable<void> {
        return this.http.delete<void>(`${this.API}/${id}`);
    }

}