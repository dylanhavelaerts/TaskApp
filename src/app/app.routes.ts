import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Tasks } from './pages/tasks/tasks';
import { AddTask } from './pages/add-task/add-task';
import { TaskDetail } from './pages/task-detail/task-detail';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
  },
  {
    path: 'tasks',
    component: Tasks,
  },
  {
    path: 'tasks/new',
    component: AddTask,
  },
  {
    path: 'tasks/:id',
    component: TaskDetail,
  },
];
