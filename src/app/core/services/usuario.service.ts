import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Usuario, UsuarioRequest } from "../models/usuario.model";

@Injectable({ providedIn: "root" })
export class UsuarioService{

    private readonly API = 'http://localhost:8080/api/usuarios';

    constructor(private http: HttpClient){}

    listar(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(this.API);
    }

    crear(data: UsuarioRequest): Observable<Usuario> {
        return this.http.post<Usuario>(this.API, data);
    }

    actualizar(id: number, data: UsuarioRequest): Observable<Usuario> {
        return this.http.put<Usuario>(`${this.API}/${id}`, data);
    }

    eliminar(id: number): Observable<void> {
        return this.http.delete<void>(`${this.API}/${id}`);
    }

}