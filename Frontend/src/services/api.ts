import { authService } from './auth';
import type {
  LoginCredentials,
  RegisterCredentials,
  User,
  Project,
  CreateProject,
  CreateTask,
  UpdateTask,
  Task
} from "../types"
const API_BASE_URL = 'http://localhost:5075/api';

class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchWithAuth(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  const token = authService.getToken();

  const headers: Record<string, string> = {
  'Content-Type': 'application/json',
  ...(options.headers as Record<string, string>),
  };

  if (token) {
  headers['Authorization'] = `Bearer ${token}`;
  }


  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // Handle 204 No Content
  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(data.message || 'Request failed');
  }

  return data;
}

export const api = {
  // Authentication
  async register(credentials: RegisterCredentials): Promise<User> {
    return fetchWithAuth('/auth/register', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  async login(credentials: LoginCredentials): Promise<User> {
    return fetchWithAuth('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  // Projects
  async getProjects(): Promise<Project[]> {
    return fetchWithAuth('/projects');
  },

  async getProject(id: number): Promise<Project> {
    return fetchWithAuth(`/projects/${id}`);
  },

  async createProject(project: CreateProject): Promise<Project> {
    return fetchWithAuth('/projects', {
      method: 'POST',
      body: JSON.stringify(project),
    });
  },

  async deleteProject(id: number): Promise<void> {
    return fetchWithAuth(`/projects/${id}`, {
      method: 'DELETE',
    });
  },

  // Tasks
  async createTask(projectId: number, task: CreateTask): Promise<Task> {
    return fetchWithAuth(`/projects/${projectId}/tasks`, {
      method: 'POST',
      body: JSON.stringify(task),
    });
  },

  async updateTask(taskId: number, updates: UpdateTask): Promise<Task> {
    return fetchWithAuth(`/tasks/${taskId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async deleteTask(taskId: number): Promise<void> {
    return fetchWithAuth(`/tasks/${taskId}`, {
      method: 'DELETE',
    });
  },
};