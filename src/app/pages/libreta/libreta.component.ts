import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LibretaService } from '../../core/services/libreta.service';
import { AlumnoService } from '../../core/services/alumno.service';
import { ToastService } from '../../core/services/toast.service';
import { LibretaResponse } from '../../core/models/libreta.model';
import { Alumno } from '../../core/models/alumno.model';
import { Trimestre } from '../../core/models/nota.model';

@Component({
    selector: 'app-libreta',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './libreta.component.html',
    styleUrls: ['./libreta.component.scss']
})

export class LibretaComponent{

    alumnos: Alumno[] = [];
    libreta: LibretaResponse | null = null;
    alumnoSelId: number | null = null;
    anioEscolar = '2024';
    trimestre: Trimestre | 'COMPLETO' = 'COMPLETO';
    cargando = false;
    descargando = false;

    trimestres = [
        {valor: 'COMPLETO', label: 'Año completo'},
        {valor: 'PRIMERO', label: '1er Trimestre'},
        {valor: 'SEGUNDO', label: '2do Trimestre'},
        {valor: 'TERCERO', label: '3er Trimestre'}
    ];
    
    constructor(
        private libretaSvc: LibretaService,
        private alumnoSvc: AlumnoService,
        private toast: ToastService
    ){
        this.alumnoSvc.listar().subscribe({
            next: data => this.alumnos = data
        });
    }

    consultar(){
        if(!this.alumnoSelId){
            this.toast.warning('Selecciona un alumno', 'Elige el alumno para ver la libreta');
            return;
        }
        this.cargando = true;
        this.libreta = null;

        const obs = this.trimestre === 'COMPLETO'
        ? this.libretaSvc.completa(this.alumnoSelId, this.anioEscolar)
        : this.libretaSvc.porTrimestre(this.alumnoSelId, this.anioEscolar,this.trimestre as Trimestre);

        obs.subscribe({
            next: data => {
                this.libreta = data;
                this.cargando = false;
                this.toast.success('Libreta cargada', `${data.alumnoNombre} — ${data.anioEscolar}`);
         },
         error: () => {
            this.cargando = false;
            this.toast.error('Error', 'No se pudo cargar la libreta');
         }
        });
    }

    descargarPdf(){
        if(!this.alumnoSelId || this.libreta) return;
        this.descargando = true;

        const obs = this.trimestre === 'COMPLETO'
        ? this.libretaSvc.descargarPdf(this.alumnoSelId, this.anioEscolar)
        : this.libretaSvc.descargarPdfTrimestre(this.alumnoSelId, this.anioEscolar, this.trimestre as Trimestre);

        obs.subscribe({
            next: blob => {
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                const nombre = this.trimestre === 'COMPLETO'
                ? `Libreta_${this.libreta!.alumnoDni}_${this.anioEscolar}`
                : `Libreta_${this.libreta!.alumnoDni}_${this.trimestre}`;
                link.href = url;
                link.download = `${nombre}.pdf`;
                link.click();
                URL.revokeObjectURL(url);
                this.descargando = false;
                this.toast.success('PDF descargado', 'La libreta fue descargada correctamente');
            },
            error: () => {
                this.descargando = false;
                this.toast.error('Error al descargar', 'No se pudo generar el PDF');
            }
        });
    }

    get aprobado(){
        return this.libreta?.resultadoFinal === 'APROBADO';
    }

}