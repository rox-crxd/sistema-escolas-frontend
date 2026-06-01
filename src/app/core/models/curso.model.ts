export interface Curso {
    id: number;
    nombre: string;
    grado: string;
    anioEscolar: string;
    profesorNombre: string;
    profesorId: number | null; 
}

export interface CursoRequest{
    nombre: string;
    grado: string;
    anioEscolar: string;
    profesorId: number | null;
}