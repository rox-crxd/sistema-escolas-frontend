import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import {Curso, CursoRequest} from "../models/curso.model";

@Injectable({providedIn: "root"})
export class CursoService {
    
    private readonly API = "http://localhost:8080/api/cursos";

    constructor(private http: HttpClient) {}

    listar(): Observable<Curso[]> {
        return this.http.get<Curso[]>(this.API);
    }

    obtener(id: number): Observable<Curso> {
        return this.http.get<Curso>(`${this.API}/${id}`);
    }

    crear(data: CursoRequest): Observable<Curso> {
        return this.http.post<Curso>(this.API, data);
    }

    actualizar(id: number, data: CursoRequest): Observable<Curso> {
        return this.http.put<Curso>(`${this.API}/${id}`, data);
    }

    eliminar(id: number): Observable<void> {
        return this.http.delete<void>(`${this.API}/${id}`);
    }
}