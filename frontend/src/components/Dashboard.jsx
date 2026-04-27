import { useState, useEffect } from 'react';
import { LogOut, Plus, Trash2, Edit2, LayoutDashboard } from 'lucide-react';
import api from '../api';

function Dashboard({ user, setUser }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'Todo' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, formData);
      } else {
        await api.post('/tasks', formData);
      }
      setIsModalOpen(false);
      setFormData({ title: '', description: '', status: 'Todo' });
      setEditingId(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const openEditModal = (task) => {
    setFormData({ title: task.title, description: task.description, status: task.status });
    setEditingId(task.id);
    setIsModalOpen(true);
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'Todo': return 'status-todo';
      case 'In Progress': return 'status-progress';
      case 'Done': return 'status-done';
      default: return 'status-todo';
    }
  };

  return (
    <div className="container animate-fade-in">
      <header className="header">
        <div className="brand">
          <LayoutDashboard className="text-primary" />
          TaskFlow
        </div>
        <div className="nav-links">
          <span className="text-muted">Hello, {user.name}</span>
          <button onClick={handleLogout} className="btn-outline" style={{ padding: '0.5rem 1rem' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <div className="task-header">
        <div>
          <h2>Your Tasks</h2>
          <p className="text-muted" style={{ marginTop: '0.25rem', fontSize: '0.875rem' }}>Organize and manage your work</p>
        </div>
        <button className="btn-primary" onClick={() => {
          setFormData({ title: '', description: '', status: 'Todo' });
          setEditingId(null);
          setIsModalOpen(true);
        }}>
          <Plus size={20} /> New Task
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="glass" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <LayoutDashboard size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
          <h3>No tasks yet</h3>
          <p className="text-muted" style={{ margin: '0.5rem 0 1.5rem' }}>Create your first task to get started.</p>
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={20} /> Create Task
          </button>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map(task => (
            <div key={task.id} className="task-card glass">
              <h3 className="task-title">{task.title}</h3>
              {task.description && <p className="task-desc">{task.description}</p>}
              <div className="task-footer">
                <span className={`task-status ${getStatusClass(task.status)}`}>
                  {task.status}
                </span>
                <div className="task-actions">
                  <button onClick={() => openEditModal(task)} className="icon-btn">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => handleDelete(task.id)} className="icon-btn delete">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Overlay */}
      <div className={`modal-overlay ${isModalOpen ? 'active' : ''}`}>
        <div className="modal-content glass">
          <div className="modal-header">
            <h3 className="modal-title">{editingId ? 'Edit Task' : 'Create New Task'}</h3>
            <button onClick={() => setIsModalOpen(false)} className="icon-btn">✕</button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Task Title</label>
              <input 
                type="text" 
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                required
                placeholder="E.g., Complete dashboard UI"
              />
            </div>
            <div className="form-group">
              <label>Description (Optional)</label>
              <textarea 
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                rows="3"
                placeholder="Add some details..."
              />
            </div>
            {editingId && (
              <div className="form-group">
                <label>Status</label>
                <select 
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="Todo">Todo</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            )}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <button type="button" className="btn-outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {editingId ? 'Save Changes' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
