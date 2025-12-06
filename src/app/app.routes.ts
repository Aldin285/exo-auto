import { Routes } from '@angular/router';
import { CourListe } from './Features/Cours/Components/cour-liste/cour-liste';
import { CoursDetail } from './Features/Cours/Components/cours-detail/cours-detail';
import { Home } from './Features/Cours/Components/home/home';
import { CoursAdd } from './Features/Cours/Components/cours-add/cours-add';
import { CoursEdit } from './Features/Cours/Components/cours-edit/cours-edit';

export const routes: Routes = [
    { path: 'cours', component: CourListe },
    // specific add route under /cours must come before the parameterized '/cours/:id'
    { path: 'cours/add', component: CoursAdd },
    { path: 'cours/:id', component: CoursDetail },
    { path: 'add', component: CoursAdd },

    {path: 'cours/edit/:id', component: CoursEdit},

    // legacy/top-level add/home routes (optional)
    { path: 'add', component: CoursAdd },
    { path: 'home', component: Home },

    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: '' },
];
