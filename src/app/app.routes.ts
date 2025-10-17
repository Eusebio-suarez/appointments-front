import { Routes } from '@angular/router';
import { AuthPageComponent } from './features/auth/pages/auth-page/auth-page.component';
import { LoginFormComponent } from './features/auth/components/login-form/login-form.component';
import { AdminPageComponent } from './features/admin/pages/admin-page/admin-page.component';
import { DashboardPagesComponent } from './features/dashboard/components/dashboard-pages/dashboard-pages.component';
import { ProfessionalPageComponent } from './features/professional/pages/professional-page/professional-page.component';

export const routes: Routes = [
    {
        path:"",
        redirectTo:"auth",
        pathMatch:'full'
    },
    {
        path: "auth",
        component: AuthPageComponent,
        children: [
            {
                path: "",
                redirectTo: "login",
                pathMatch: 'full'
            },
            {
                path: "login",
                component: LoginFormComponent
            }
        ]
    },
    {
        path:"admin",
        component:AdminPageComponent
    },
    {
        path:"dashboard",
        component:DashboardPagesComponent
    },
    {
        path:"professional",
        component:ProfessionalPageComponent
    }
];
