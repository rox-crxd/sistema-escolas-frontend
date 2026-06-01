import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible) {
      <div class="overlay" (click)="cancelar()">
        <div class="dialog" (click)="$event.stopPropagation()">

          <div class="dialog__icon"
               [class.dialog__icon--danger]="tipo === 'danger'"
               [class.dialog__icon--warning]="tipo === 'warning'">
            @switch (tipo) {
              @case ('danger')  { <span>🗑</span> }
              @case ('warning') { <span>⚠</span> }
              @default          { <span>❓</span> }
            }
          </div>

          <h3 class="dialog__title">{{ titulo }}</h3>
          <p  class="dialog__mensaje">{{ mensaje }}</p>

          <div class="dialog__actions">
            <button class="dialog__btn dialog__btn--cancel"
                    (click)="cancelar()">
              Cancelar
            </button>
            <button class="dialog__btn"
                    [class.dialog__btn--danger]="tipo === 'danger'"
                    [class.dialog__btn--warning]="tipo === 'warning'"
                    (click)="confirmar()">
              {{ labelConfirmar }}
            </button>
          </div>

        </div>
      </div>
    }
  `,
  styleUrls: ['./confirm-dialog.component.scss']
})
export class ConfirmDialogComponent {
      @Input() visible       = false;
  @Input() titulo        = '¿Estás seguro?';
  @Input() mensaje       = 'Esta acción no se puede deshacer.';
  @Input() labelConfirmar = 'Eliminar';
  @Input() tipo: 'danger' | 'warning' | 'info' = 'danger';

  @Output() confirmado = new EventEmitter<void>();
  @Output() cancelado  = new EventEmitter<void>();

  confirmar() {
    this.confirmado.emit();
    this.visible = false;
  }

  cancelar() {
    this.cancelado.emit();
    this.visible = false;
  }
}