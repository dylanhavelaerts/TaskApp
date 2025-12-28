import { Pipe, PipeTransform } from '@angular/core';
import { Tasks } from '../pages/tasks/tasks';
import { Task } from '../model/task.model';

@Pipe({
  name: 'taskFilter',
})
export class TaskFilterPipe implements PipeTransform {
  transform(tasks: Task[], searchTerm?: string): Task[] {
    if (!tasks) return [];
    if (!searchTerm) return tasks;

    return tasks.filter((t) => t.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }
}
