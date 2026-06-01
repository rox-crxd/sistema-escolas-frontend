import { Pipe, PipeTransform } from '@angular/core';
import { Usuario } from '../../core/models/usuario.model';

@Pipe({ name: 'rolCount', standalone: true })
export class RolCountPipe implements PipeTransform {
  transform(usuarios: Usuario[], rol: string): number {
    return usuarios.filter(u => u.rol === rol).length;
  }
}