export type TaskStatus = 'to_do' | 'pending' | 'in_progress' | 'done';

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  _id: string;
  taskId: string;
  actor: string;
  fromStatus: string;
  toStatus: string;
  timestamp: string;
}