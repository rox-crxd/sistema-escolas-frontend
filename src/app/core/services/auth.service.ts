import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable, tap } from "rxjs";
import { LoginRequest, LoginResponse } from "../models/usuario.model";

@Injectable({ providedIn: "root" })
export class AuthService {

    private readonly API = 'http://localhost:8080/api/auth';
    private usuarioSubject = new BehaviorSubject<LoginResponse | null>(this.cargarSesion());

    usuario$ = this.usuarioSubject.asObservable();

    constructor(private http:HttpClient,private router: Router){}

    login(request: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.API}/login`, request)
        .pipe(tap(res => {
            localStorage.setItem('token', res.token);
            localStorage.setItem('usuario', JSON.stringify(res));
            this.usuarioSubject.next(res);
        }));
    }

    logout(){
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        this.usuarioSubject.next(null);
        this.router.navigate(['/login']);
    }

    get token(): string | null {
        return localStorage.getItem('token');
    }
    get usuarioActual(): LoginResponse | null {
        return this.usuarioSubject.value;
    }
    get esDirector(): boolean{
        return this.usuarioActual?.rol === 'DIRECTOR';
    }
    estaAutenticado(): boolean {
        return !!this.token;
    }

    private cargarSesion(): LoginResponse | null {
        const data = localStorage.getItem('usuario');
        return data ? JSON.parse(data) : null;
    }
}