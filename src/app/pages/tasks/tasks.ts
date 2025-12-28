import { Component, Input, OnInit } from '@angular/core';
import { Task } from '../../model/task.model';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../components/task-item/task-item';
import { FormsModule } from '@angular/forms';
import { TaskFilterPipe } from '../../pipes/task-filter.pipe';
import { TaskSortPipe } from '../../pipes/task-sort.pipe';

@Component({
  selector: 'app-tasks',
  imports: [TaskItem, FormsModule, TaskFilterPipe, TaskSortPipe],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  searchTerm: string = '';
  sortKey: 'title' | 'dueDate' | undefined = undefined;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks) => (this.tasks = tasks),
      error: (err) => console.error(err),
    });
  }

  onChildClicked(task: Task) {
    task.completed = !task.completed;
  }
}
