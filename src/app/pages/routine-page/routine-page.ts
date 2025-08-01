import { Component, OnInit } from '@angular/core';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {RoutineCardComponent} from '../../components/routine-card.component/routine-card.component';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-routine-page',
  templateUrl: './routine-page.html',
  imports: [CommonModule, FormsModule, HttpClientModule, RoutineCardComponent],
  styleUrls: ['./routine-page.css']
})
export class RoutinePageComponent implements OnInit {
  routines: any[] = [];
  exercises: any[] = [];
  query = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadRoutines();
    this.loadExercises();
  }

  loadRoutines() {
    this.http.get<any[]>('/api/user/routines').subscribe(res => {
      this.routines = res;
    });
  }

  loadExercises() {
    this.http.get<any[]>(`/api/exercises?query=${this.query}`).subscribe(res => {
      this.exercises = res;
    });
  }

  onSearch() {
    this.loadExercises();
  }

  generateRoutineAI() {
    const goals = prompt('¿Qué deseas entrenar hoy? (Ej: fuerza, volumen, pierna + core)');
    if (!goals) return;

    this.http.post('/api/ai/generate-routine', { goals }).subscribe((res: any) => {
      alert('Rutina generada por IA añadida');
      this.routines.push(res);
    });
  }
}
