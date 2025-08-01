import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './sign-in.html',
  styleUrls: ['./sign-in.css']
})
export class SignIn {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      remember: [false]
    });
  }

  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    try {
      const res: any = await this.http.post('/api/auth/login', { email, password }).toPromise();

      alert('Inicio de sesión exitoso');
      localStorage.setItem('token', res.token); // Guardamos el token
      this.router.navigate(['/personal-profile']);
    } catch (err: any) {
      console.error('Error en login:', err);
      alert(err.error?.message || 'Credenciales inválidas o error de servidor');
    }
  }
  goToSignUp() {
    this.router.navigate(['/sign-up']);
  }

}
