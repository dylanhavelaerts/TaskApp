import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Task } from '../../model/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
  imports: [RouterLink],
})
export class TaskDetail implements OnInit {
  task?: Task;

  constructor(private route: ActivatedRoute, private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.task = this.taskService.getById(id)
  }

  removeTask(id: number){
    this.taskService.remove(id)
    this.router.navigate(['/tasks']);
  }
}
