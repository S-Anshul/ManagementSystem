export interface User {
  userId: number;
  username: string;
  token: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  password: string;
}

export interface Project {
  id: number;
  title: string;
  description?: string;
  createdAt: string;
  tasks: Task[];
}

export interface CreateProject {
  title: string;
  description?: string;
}

export interface Task {
  id: number;
  title: string;
  dueDate?: string;
  isCompleted: boolean;
}

export interface CreateTask {
  title: string;
  dueDate?: string;
}

export interface UpdateTask {
  title?: string;
  dueDate?: string;
  isCompleted?: boolean;
}