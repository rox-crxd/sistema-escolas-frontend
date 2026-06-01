export interface Alumno {
    id: number;
    dni: string;
    nombre: string;
    apellido: string;
    fechaNacimiento: String;
    grado: string;
    seccion: string;
    anioEscolar: string;
    activo: boolean;
}

export interface AlumnoRequest{
    dni: string;
    nombre: string;
    apellido: string;
    fechaNacimiento: String;
    grado: string;
    seccion: string;
    anioEscolar: string;
}

