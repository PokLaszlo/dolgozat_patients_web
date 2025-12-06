import { Routes } from '@angular/router';

import { About } from './about/about';
import { Home } from './home/home';
import { Visit } from './visit/visit';
import { Patient } from './patient/patient';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', component: Home },
    { path: 'about', component: About },
    { path: 'visit', component: Visit },
    { path: 'patient', component: Patient }
];
