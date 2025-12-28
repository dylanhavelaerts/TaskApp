import { Component } from '@angular/core';
import { Priority, Task } from '../../model/task.model';
import { TaskService } from '../../services/task.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {
  submissionError: string | null = null;

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  onSubmit(
    title: string,
    description: string,
    priority: string,
    dueDate: string,
    completed: boolean
  ) {
    if (!title.trim() || !dueDate) {
      this.submissionError = 'Titel en deadline zijn verplicht';
      return;
    }

    const task: Omit<Task, 'id'> = {
      title: title.trim(),
      description: description.trim(),
      priority: priority as Priority,
      dueDate: new Date(dueDate),
      completed
    };

    this.taskService.create(task as Task);
    this.router.navigate(['/tasks']);
  }
}