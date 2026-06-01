export interface CursoLibreta {
    cursoNombre: string;
    notaPrimero: number | null;
    notaSegundo: number | null;
    notaTercero: number | null;
    promedioCurso: number | null;
    estadoCurso: string;
}

export interface LibretaResponse{
    alumnoId: number;
    alumnoNombre: string;
    alumnoDni: string;
    grado: string;
    seccion: string;
    anioEscolar: string;
    totalPresentes: number | null;
    totalTardes: number | null;
    totalFaltas: number | null;
    cursos: CursoLibreta[];
    promedioGeneral: number;
    resultadoFinal: string;
}

