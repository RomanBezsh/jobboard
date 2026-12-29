import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'jobs',
        pathMatch: 'full'
      },
      {
        path: 'jobs',
        loadComponent: () =>
          import('./features/jobs/jobs-page/jobs-page')
            .then(m => m.JobsPage)
      }
    ]
  }
];