import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../model/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {

  private http = inject(HttpClient);
  private readonly DATA_URL = 'assets/tasks.json';

  private _tasks = signal<Task[]>([]);
  private _loading = signal(false);
  private _error = signal<string | null>(null);
  private _loaded = false;

  readonly tasks = this._tasks.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  load() {
    if (this._loaded) return;

    this._loading.set(true);

    this.http.get<Task[]>(this.DATA_URL).subscribe({
      next: data => {
        this._tasks.set(data) 
        this._loaded = true
      },
      error: () => this._error.set('Kon taken niet laden'),
      complete: () => this._loading.set(false),
    });
  }

  getById(id: number): Task | undefined {
    return this._tasks().find(t => t.id === id);
  }

  create(task: Task) {
    const list = this._tasks();
    const newId =
      list.length > 0 ? Math.max(...list.map(t => t.id)) + 1 : 1;

    this._tasks.set([...list, { ...task, id: newId }]);
  }

  update(id: number, toChange: Partial<Task>) {
    this._tasks.update(list =>
      list.map(t => t.id === id ? { ...t, ...toChange } : t)
    );
  }

  remove(id: number) {
    this._tasks.update(list =>
      list.filter(t => t.id !== id)
    );
  }
}
