import { Pipe, PipeTransform } from '@angular/core';
import { Asistencia } from '../../core/models/asistencia.model';

@Pipe({ name: 'filterEstado', standalone: true })
export class FilterEstadoPipe implements PipeTransform {
  transform(asistencias: Asistencia[], estado: string): number {
    return asistencias.filter(a => a.estado === estado).length;
  }
}