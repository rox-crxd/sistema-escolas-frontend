import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

export interface Toast {
    id: number;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message?: string;
    duration: number;
    closing?: boolean;
}

@Injectable({providedIn: 'root'})
export class ToastService {
     
    private contador = 0;
    private toastsSubject = new BehaviorSubject<Toast[]>([]);
    toasts$ = this.toastsSubject.asObservable();

    //-Métodos rápidos
  success(title: string, message?: string) {
    this.agregar({ type: 'success', title, message });
  }

  error(title: string, message?: string) {
    this.agregar({ type: 'error', title, message });
  }

  warning(title: string, message?: string) {
    this.agregar({ type: 'warning', title, message });
  }

  info(title: string, message?: string) {
    this.agregar({ type: 'info', title, message });
  }

  cerrar(id: number) {
    //Animación de salida antes de eliminar
    const toasts = this.toastsSubject.value.map(t=> 
        t.id == id ? { ...t, closing: true } : t
    );
    this.toastsSubject.next(toasts);

    setTimeout(() => {
        this.toastsSubject.next(this.toastsSubject.value.filter(t => t.id !== id));
    }, 300);
  }

  private agregar(config: Partial<Toast>){
    const id = ++this.contador;
    const duration = config.duration ?? 5000;

    const toast: Toast = {
        id, 
        type: config.type ?? 'info',
        title: config.title ?? '',
        message: config.message,
        duration,
        closing: false
    };
    this.toastsSubject.next([...this.toastsSubject.value, toast]);

    //Auto-cerrar después de la duración ms
    setTimeout(() => this.cerrar(id), duration);
  }
}