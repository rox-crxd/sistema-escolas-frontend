import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import {Nota, NotaRequest} from "../models/nota.model";

@Injectable({providedIn: "root"})
export class NotaService {

    private readonly API = "http://localhost:8080/api/notas";

    constructor(private http: HttpClient) {}

    porAlumno(alumnoId: number, anioEscolar: string): Observable<Nota[]> {
        return this.http.get<Nota[]>(`${this.API}/alumno/${alumnoId}`,
      { params: new HttpParams()
          .set('anioEscolar', anioEscolar) }); 
    }

    registrar(data: NotaRequest): Observable<Nota> {
        return this.http.post<Nota>(this.API, data);
    }

    actualizar(id: number, data: NotaRequest): Observable<Nota> {
        return this.http.put<Nota>(`${this.API}/${id}`, data);
    }

    eliminar(id: number): Observable<void> {
        return this.http.delete<void>(`${this.API}/${id}`);
    }
    
}

