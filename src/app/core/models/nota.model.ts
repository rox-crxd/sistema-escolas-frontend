export type Trimestre = 'PRIMERO' | 'SEGUNDO' | 'TERCERO' ;

export interface Nota {
    id: number;
    alumnoId: number;
    alumnoNombre: string;
    cursoId: number;
    cursoNombre: string;
    nota: number;
    trimestre: Trimestre;
    anioEscolar: string;
}

export interface NotaRequest {
    alumnoId: number;
    cursoId: number;
    nota: number;
    trimestre: Trimestre;
    anioEscolar: string;
}