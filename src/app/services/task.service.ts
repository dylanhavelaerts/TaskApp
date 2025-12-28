import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Task } from '../model/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly DATA_URL = 'assets/tasks.json';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.DATA_URL);
  }

  getTaskById(id: number): Observable<Task | undefined> {
    return this.getTasks().pipe(map((tasks) => tasks.find((task) => task.id === id)));
  }
}
