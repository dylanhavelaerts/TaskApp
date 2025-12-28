import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../model/task.model';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-task-item',
  imports: [RouterLink, DatePipe],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem {
  @Input() task!: Task;
  @Output() checkboxClicked = new EventEmitter();

  notifyParent() {
    this.checkboxClicked.emit(this.task);
  }
}
