import { Routes } from '@angular/router';
import { Login } from './login/login';
import { MuroComponent } from './muro/muro';
import { PerfilComponent } from './perfil/perfil';
export const routes: Routes = [
    {
        path:'login',
        component:Login,
    },
    {
        path:'muro',
        component:MuroComponent,
    },
    {
        path:'perfil',
        component:PerfilComponent,
    },
];
