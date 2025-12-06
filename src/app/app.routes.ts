import { Routes } from '@angular/router';
import { CourListe } from './Features/Cours/Components/cour-liste/cour-liste';
import { CoursDetail } from './Features/Cours/Components/cours-detail/cours-detail';
import { Home } from './Features/Cours/Components/home/home';

export const routes: Routes = [
   
    { path: 'cours', component: CourListe },
    { path: 'cours/:id', component: CoursDetail },
    { path: 'home', component: Home },

     { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: '' },
];
