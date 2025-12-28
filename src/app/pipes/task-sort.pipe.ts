import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../model/task.model';
import { Title } from '@angular/platform-browser';

@Pipe({
  name: 'taskSort',
})
export class TaskSortPipe implements PipeTransform {
  transform(tasks?: Task[], sortKey?: 'title' | 'dueDate' | ''): Task[] {
    if (!tasks || !sortKey) return tasks ?? [];

    return [...tasks].sort((a, b) => {
      if (sortKey === 'title') return a.title.localeCompare(b.title);

      if (sortKey === 'dueDate') return a.dueDate.localeCompare(b.dueDate);

      return 0;
    });
  }
}
