import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { ToastService, Toast } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      @for (toast of toasts; track toast.id) {
        <div class="toast toast--{{ toast.type }}"
             [class.toast--closing]="toast.closing">
          <div class="toast__icon">
            @switch (toast.type) {
              @case ('success') { <span>✓</span> }
              @case ('error')   { <span>✕</span> }
              @case ('warning') { <span>⚠</span> }
              @case ('info')    { <span>ℹ</span> }
            }
          </div>
          <div class="toast__content">
            <p class="toast__title">{{ toast.title }}</p>
            @if (toast.message) {
              <p class="toast__message">{{ toast.message }}</p>
            }
          </div>
          <button class="toast__close"
                  (click)="cerrar(toast.id)">✕</button>
          <div class="toast__progress"
               [style.animation-duration]="toast.duration + 'ms'">
          </div>
        </div>
      }
    </div>
  `,
  styleUrls: ['./toast.component.scss']
})
export class ToastComponent implements OnInit, OnDestroy {
  toasts: Toast[] = [];
  private destroy$ = new Subject<void>();

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.toastService.toasts$
      .pipe(takeUntil(this.destroy$))
      .subscribe(toasts => this.toasts = toasts);
  }

  cerrar(id: number) {
    this.toastService.cerrar(id);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}