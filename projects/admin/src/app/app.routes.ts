import { Routes } from '@angular/router';
import { LoginComponent } from './Components/login/login.component';
import { MainLayoutComponent } from './Components/main-layout/main-layout.component';
import { adminGuard } from './Guard/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'admin',
    component: MainLayoutComponent,
    canActivateChild: [adminGuard],
    children: [
      {
        path: '',
        redirectTo: '/admin/users', // Redirect to 'users' when the user navigates to '/admin'
        pathMatch: 'full', // Ensure that the redirect happens only for the exact match
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./Components/users/users.component').then(
            (obj) => obj.UsersComponent
          ),
      },
      {
        path: 'tasks',
        loadComponent: () =>
          import('./Components/tasks/tasks.component').then(
            (obj) => obj.TasksComponent
          ),
      },
    ],
  },
];
