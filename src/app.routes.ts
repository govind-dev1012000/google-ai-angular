
import { Routes } from '@angular/router';
import { LayoutComponent } from './app/core/layout/layout.component';
import { authGuard } from './app/core/guards/auth.guard';
import { roleGuard } from './app/core/guards/role.guard';
import { UserRole } from './app/shared/models/user.model';

export const APP_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./app/features/auth/login/login.component').then(c => c.LoginComponent),
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./app/features/dashboard/dashboard.component').then(c => c.DashboardComponent),
      },
      {
        path: 'projects',
        loadComponent: () => import('./app/features/projects/project-list/project-list.component').then(c => c.ProjectListComponent),
      },
      {
        path: 'tasks',
        loadComponent: () => import('./app/features/tasks/task-board/task-board.component').then(c => c.TaskBoardComponent),
      },
      {
        path: 'users',
        loadComponent: () => import('./app/features/users/user-management/user-management.component').then(c => c.UserManagementComponent),
        canActivate: [roleGuard],
        data: { roles: [UserRole.ADMIN] },
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' }
];
