import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { authService } from '../services/auth';
import { Project } from '../types';

export const Dashboard = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();
  const user = authService.getUser();

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await api.getProjects();
      setProjects(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.createProject({ title, description });
      setTitle('');
      setDescription('');
      setShowForm(false);
      loadProjects();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      await api.deleteProject(id);
      loadProjects();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>My Projects</h1>
          <p>Welcome, {user?.username}!</p>
        </div>
        <button onClick={handleLogout} className="btn-secondary">
          Logout
        </button>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="create-project-section">
        {!showForm ? (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            + New Project
          </button>
        ) : (
          <div className="create-form">
            <h3>Create New Project</h3>
            <form onSubmit={handleCreateProject}>
              <div className="form-group">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Project title (3-100 characters)"
                  required
                  minLength={3}
                  maxLength={100}
                />
              </div>

              <div className="form-group">
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Description (optional, max 500 characters)"
                  maxLength={500}
                  rows={3}
                />
              </div>

              <div className="form-actions">
                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? 'Creating...' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      <div className="projects-grid">
        {projects.length === 0 ? (
          <div className="empty-state">
            <p>No projects yet. Create your first project to get started!</p>
          </div>
        ) : (
          projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              {project.description && <p className="description">{project.description}</p>}
              
              <div className="project-stats">
                <span>📅 {new Date(project.createdAt).toLocaleDateString()}</span>
                <span>
                  ✓ {project.tasks.filter(t => t.isCompleted).length} / {project.tasks.length} tasks
                </span>
              </div>

              <div className="project-actions">
                <button
                  onClick={() => navigate(`/projects/${project.id}`)}
                  className="btn-primary"
                >
                  View Details
                </button>
                <button
                  onClick={() => handleDeleteProject(project.id)}
                  className="btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};