import { Component, Input, OnInit, Signal } from '@angular/core';
import { Task } from '../../model/task.model';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../components/task-item/task-item';
import { FormsModule } from '@angular/forms';
import { TaskFilterPipe } from '../../pipes/task-filter.pipe';
import { TaskSortPipe } from '../../pipes/task-sort.pipe';
import { AddTask } from "../add-task/add-task";

@Component({
  selector: 'app-tasks',
  imports: [TaskItem, FormsModule, TaskFilterPipe, TaskSortPipe, AddTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})

export class Tasks implements OnInit {
  tasks!: Signal<Task[]>;
  searchTerm: string = '';
  sortKey: 'title' | 'dueDate' | undefined = undefined;

  constructor(private taskService: TaskService) {
    this.tasks = this.taskService.tasks;
  }

  ngOnInit(): void {
    this.taskService.load();
  }

  onChildClicked(task: Task) {
    this.taskService.update(task.id, { completed: !task.completed });
  }
}
