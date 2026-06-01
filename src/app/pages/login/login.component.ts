import { Component } from '@angular/core';
import { FormBuilder, FormGroup,
         Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  form: FormGroup;
  cargando = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private toast: ToastService,
    private router: Router
  ) {
    this.form = this.fb.group({
      dni:      ['', [Validators.required,
                      Validators.pattern(/^\d{8}$/)]],
      password: ['', [Validators.required,
                      Validators.minLength(6)]]
    });
  }

  ingresar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Formulario incompleto',
        'Verifica los datos ingresados');
      return;
    }

    this.cargando = true;

    this.auth.login(this.form.value).subscribe({
      next: res => {
        this.toast.success('Bienvenido',
          `Hola ${res.nombre}, ingresaste como ${res.rol}`);
        this.router.navigate(['/dashboard']);
      },
      error: err => {
        this.cargando = false;
        const msg = err.error?.error ?? 'Error al iniciar sesión';
        this.toast.error('Acceso denegado', msg);
      }
    });
  }

  get dni()      { return this.form.get('dni')!; }
  get password() { return this.form.get('password')!; }
}