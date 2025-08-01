import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnInit,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './sign-up.html',
  styleUrls: ['./sign-up.css']
})
export class SignUpComponent implements AfterViewInit, OnInit {
  email = '';
  password = '';
  username = '';
  logoUrl = 'assets/header/fit4all.png'; // Ruta local al logo

  @ViewChild('usernameRequirements') usernameReq?: ElementRef;
  @ViewChild('passwordRequirements') passwordReq?: ElementRef;

  private http = inject(HttpClient);

  constructor(private router: Router) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {}

  showElement(el?: ElementRef) {
    el?.nativeElement?.style?.setProperty('display', 'block');
  }

  hideElement(el?: ElementRef) {
    el?.nativeElement?.style?.setProperty('display', 'none');
  }

  onUsernameFocus() {
    this.showElement(this.usernameReq);
  }

  onUsernameBlur() {
    this.hideElement(this.usernameReq);
  }

  onPasswordFocus() {
    this.showElement(this.passwordReq);
  }

  onPasswordBlur() {
    this.hideElement(this.passwordReq);
  }

  validateUsername() {
    const rules: Record<string, boolean> = {
      'first-letter': /^[A-Za-z]/.test(this.username),
      'alphanumeric': /^[A-Za-z0-9]+$/.test(this.username),
      'length': this.username.length >= 5
    };

    this.toggleValidation('first-letter', rules['first-letter']);
    this.toggleValidation('alphanumeric', rules['alphanumeric']);
    this.toggleValidation('length', rules['length']);
  }

  validatePassword() {
    const rules: Record<string, boolean> = {
      'password-length': this.password.length >= 8,
      'password-uppercase': /[A-Z]/.test(this.password),
      'password-lowercase': /[a-z]/.test(this.password),
      'password-number': /\d/.test(this.password),
      'password-special': /[@$!%*?&]/.test(this.password)
    };

    for (const [id, valid] of Object.entries(rules)) {
      this.toggleValidation(id, valid);
    }
  }

  private toggleValidation(id: string, isValid: boolean) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.toggle('valid', isValid);
      const span = el.querySelector('span');
      if (span) {
        span.style.display = isValid ? 'inline' : 'none';
      }
    }
  }

  async onSubmit(event: Event) {
    event.preventDefault();

    const isUsernameValid = ['first-letter', 'alphanumeric', 'length'].every(id =>
      document.getElementById(id)?.classList.contains('valid')
    );

    const isPasswordValid = [
      'password-length',
      'password-uppercase',
      'password-lowercase',
      'password-number',
      'password-special'
    ].every(id => document.getElementById(id)?.classList.contains('valid'));

    if (!isUsernameValid || !isPasswordValid) {
      alert('Corrige los errores antes de continuar.');
      return;
    }

    try {
      const res = await this.http.post<any>('http://localhost:3000/api/auth/register', {
        email: this.email,
        password: this.password,
        username: this.username
      }).toPromise();

      alert('Usuario registrado correctamente.');
      this.router.navigate(['/sign-in']);
    } catch (err: any) {
      alert('Error en el registro: ' + (err?.error?.message || 'intenta más tarde.'));
    }
  }

  goToSignIn() {
    this.router.navigate(['/sign-in']);
  }
}
