import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Alumno, AlumnoRequest } from "../models/alumno.model";

@Injectable({providedIn: "root"})
export class AlumnoService {
    private readonly API = 'http://localhost:8080/api/alumnos';

    constructor(private http: HttpClient) {}

    listar(): Observable<Alumno[]> {
        return this.http.get<Alumno[]>(this.API);
    }

    buscar(texto: string): Observable<Alumno[]> {
        return this.http.get<Alumno[]>(`${this.API}/buscar`,
      { params: new HttpParams().set('texto', texto) });
    }

    obtener(id: number): Observable<Alumno> {
        return this.http.get<Alumno>(`${this.API}/${id}`);
    }

    crear(data: AlumnoRequest): Observable<Alumno> {
        return this.http.post<Alumno>(this.API, data);
    }

    actualizar(id: number, data: AlumnoRequest): Observable<Alumno> {
        return this.http.put<Alumno>(`${this.API}/${id}`, data);
    }

    eliminar(id: number): Observable<void> {
        return this.http.delete<void>(`${this.API}/${id}`);
    }
}