export type EstadoAsistencia = 'PRESENTE' | 'TARDE' | 'FALTA';

export interface Asistencia {
    id: number;
    alumnoId: number;
    alumnoNombre: string;
    fecha: string;
    estado: EstadoAsistencia;
}

export interface AsistenciaRequest {
    alumnoId: number;
    fecha: string;
    estado: EstadoAsistencia;
}