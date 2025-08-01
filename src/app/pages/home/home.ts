import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  currentSlide = 0;
  intervalId: any;

  slides = [
    {
      video: 'assets/videos/sport.mp4',
      title: 'Entrena donde quieras',
      description: 'Rutinas en casa, gimnasio o al aire libre. Tú eliges el lugar, nosotros el plan.'
    },
    {
      video: 'assets/videos/food_slider.mp4',
      title: 'Comidas que te motivan',
      description: 'Planes alimenticios sabrosos y adaptados a ti.'
    },
    {
      video: 'assets/videos/physical_change.mp4',
      title: 'Ve tu evolución',
      description: 'Gráficas y logros que impulsan tu progreso real.'
    }
  ];

  sections = [
    {
      title: 'Rutinas de entrenamiento',
      text: 'Entrena donde y cuando quieras con nuestras rutinas adaptadas a todos los niveles. Desde quemar grasa en casa hasta ganar fuerza en el gym, ¡nosotros te guiamos paso a paso!',
      videoUrl: 'assets/videos/gym.mp4',
    },
    {
      title: 'Dietas',
      text: 'Comer bien nunca fue tan fácil. Recibe planes alimenticios según tus gustos, horarios y objetivos: ya sea bajar peso, tonificar o simplemente sentirte mejor cada día.',
      videoUrl: 'assets/videos/foot_main.mp4',
    },
    {
      title: 'Progreso personal',
      text: 'Visualiza tu evolución real. Sigue tus logros semanales y mensuales con gráficas claras, recibe motivación diaria y celebra tus avances con nosotros.',
      videoUrl: 'assets/videos/personal_progress.mp4',
    }
  ];
  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    }, 6000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
}
