export interface Task {
  id: number;
  title: string;
  description?: string;
  dueDate: Date;
  priority: Priority;
  completed: boolean;
}

export enum Priority {
  low = 'low',
  medium = 'medium',
  high = 'high'
}