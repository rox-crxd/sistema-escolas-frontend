export interface Usuario {
    id: number;
    dni: string;
    nombre: string;
    apellido: string;
    rol: 'DIRECTOR' | 'PROFESOR';
    activo: boolean;
}

export interface UsuarioRequest {
    dni: string;
    nombre: string;
    apellido: string;
    password: string;
    rol: 'DIRECTOR' | 'PROFESOR';
}

export interface LoginRequest {
    dni: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    dni: string;
    nombre: string;
    apellido: string;
    rol: string;
}