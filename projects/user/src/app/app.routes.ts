import { Routes } from '@angular/router';
import { LoginComponent } from './Components/login/login.component';
import { RegisterComponent } from './Components/register/register.component';
import { MainLayoutComponent } from './Components/main-layout/main-layout.component';
import { userGuard } from './Guard/user.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'signup',
    component: RegisterComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivateChild: [userGuard],
    children: [
      {
        path: '',
        redirectTo: '/tasks', // Redirect to 'user' when the user navigates to '/user'
        pathMatch: 'full', // Ensure that the redirect happens only for the exact match
      },
      {
        path: 'tasks',
        loadComponent: () =>
          import('./Components/tasks/tasks.component').then(
            (obj) => obj.TasksComponent
          ),
      },
      {
        path: 'details/:id',
        loadComponent: () =>
          import('./Components/details/details.component').then(
            (obj) => obj.DetailsComponent
          ),
      },
    ],
  },
];
