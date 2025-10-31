import { useState, useEffect, FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Project, Task } from '../types';

export const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProject();
  }, [id]);

  const loadProject = async () => {
    try {
      const data = await api.getProject(Number(id));
      setProject(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleCreateTask = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.createTask(Number(id), {
        title: taskTitle,
        dueDate: taskDueDate || undefined,
      });
      setTaskTitle('');
      setTaskDueDate('');
      loadProject();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    try {
      await api.updateTask(task.id, { isCompleted: !task.isCompleted });
      loadProject();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!window.confirm('Delete this task?')) return;

    try {
      await api.deleteTask(taskId);
      loadProject();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!project) {
    return <div className="loading">Loading...</div>;
  }

  const completedTasks = project.tasks.filter(t => t.isCompleted).length;
  const totalTasks = project.tasks.length;

  return (
    <div className="project-details">
      <button onClick={() => navigate('/dashboard')} className="btn-back">
        ← Back to Dashboard
      </button>

      <div className="project-header">
        <div>
          <h1>{project.title}</h1>
          {project.description && <p className="description">{project.description}</p>}
          <p className="meta">
            Created on {new Date(project.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="progress-circle">
          <div className="progress-text">
            {completedTasks}/{totalTasks}
          </div>
          <small>Completed</small>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="add-task-form">
        <h3>Add New Task</h3>
        <form onSubmit={handleCreateTask}>
          <div className="form-row">
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Task title"
              required
              maxLength={200}
            />
            <input
              type="date"
              value={taskDueDate}
              onChange={(e) => setTaskDueDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Adding...' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>

      <div className="tasks-section">
        <h3>Tasks ({totalTasks})</h3>
        {project.tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet. Add your first task above!</p>
          </div>
        ) : (
          <div className="tasks-list">
            {project.tasks.map((task) => (
              <div
                key={task.id}
                className={`task-item ${task.isCompleted ? 'completed' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={() => handleToggleComplete(task)}
                />
                <div className="task-content">
                  <span className="task-title">{task.title}</span>
                  {task.dueDate && (
                    <span className="task-due-date">
                      📅 Due: {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="btn-delete"
                  title="Delete task"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};