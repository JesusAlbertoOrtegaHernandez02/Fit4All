import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { SignIn } from './pages/sign-in/sign-in';
import {SignUpComponent} from './pages/sign-up/sign-up';
import {PersonalProfileComponent} from './pages/personal-profile/personal-profile';
import {RoutinePageComponent} from './pages/routine-page/routine-page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'sign-in', component: SignIn },
  {path: 'sign-up', component: SignUpComponent },
  {path: 'personal-profile', component: PersonalProfileComponent },
  {path: 'routine-page', component: RoutinePageComponent },
  { path: '**', redirectTo: 'home' }
];

