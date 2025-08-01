import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-personal-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './personal-profile.html',
  styleUrls: ['./personal-profile.css']
})
export class PersonalProfileComponent implements OnInit {
  user = {
    avatarUrl: '',
    firstName: '',
    lastName: '',
    email: '',
    heightCm: 0,
    weightKg: 0
  };

  userStats = {
    routines: 0,
    diets: 0,
    progress: 0
  };

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.fetchProfile();
    this.fetchStats();
  }

  /** Devuelve los headers con el token JWT guardado */
  getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      Authorization: `Bearer ${token}`
    };
  }

  /** Obtiene el perfil del usuario desde el backend */
  fetchProfile() {
    this.http.get<any>('/api/user/me', { headers: this.getAuthHeaders() }).subscribe({
      next: (data) => {
        this.user = {
          avatarUrl: data.avatarUrl,     // ✅ camelCase
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          heightCm: data.heightCm,
          weightKg: data.weightKg
        };
      },
      error: (err) => {
        console.error('Error al obtener el perfil:', err);
        alert('No se pudo cargar el perfil');
      }
    });
  }


  /** Obtiene las estadísticas del usuario */
  fetchStats() {
    this.http.get<any>('/api/user/stats', { headers: this.getAuthHeaders() }).subscribe({
      next: (data) => this.userStats = data,
      error: (err) => console.error('Error al cargar estadísticas:', err)
    });
  }

  /** Envía los cambios del perfil al backend */
  onSaveProfile() {
    const updatedUser = {
      firstName: this.user.firstName,
      lastName: this.user.lastName,
      email: this.user.email,
      heightCm: this.user.heightCm,
      weightKg: this.user.weightKg
    };

    this.http.put('/api/user/me', updatedUser, { headers: this.getAuthHeaders() }).subscribe({
      next: () => alert('Perfil actualizado correctamente'),
      error: () => alert('Error al guardar cambios')
    });
  }


  /** Sube un nuevo avatar */
  onAvatarChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    this.http.post('/api/user/avatar', formData, { headers: this.getAuthHeaders() }).subscribe({
      next: () => {
        alert('Avatar actualizado');
        this.fetchProfile(); // Refrescar para ver el nuevo avatar
      },
      error: () => alert('Error al subir avatar')
    });
  }

  /** Ir a otra sección (routines/diets/progress) */
  goTo(section: string) {
    this.router.navigate([`/${section}`]);
  }

  /** Cerrar sesión */
  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/sign-in']);
  }
}
