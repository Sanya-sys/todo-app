import React, { useState } from 'react';
import type { Task, TaskStatus } from '../types';
import './EditTaskForm.css';

interface EditTaskFormProps {
  task: Task;
  onUpdate: (id: string, title: string, description: string, status: TaskStatus) => void;
  onCancel: () => void;
}

const STATUS_OPTIONS: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];

const STATUS_COLORS: Record<TaskStatus, string> = {
  'Pending': '#888',
  'In Progress': '#f5a623',
  'Completed': '#27ae60',
};

const EditTaskForm: React.FC<EditTaskFormProps> = ({ task, onUpdate, onCancel }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [errors, setErrors] = useState<{ title?: string }>({});

  const handleUpdate = () => {
    if (!title.trim()) {
      setErrors({ title: 'Title is required' });
      return;
    }
    onUpdate(task.id, title.trim(), description.trim(), status);
  };

  return (
    <div className="edit-task-form animate-slide-in">
      <div className="form-header">
        <button className="back-btn" onClick={onCancel}>
          <span className="back-arrow">←</span> Edit Task
        </button>
      </div>
      <div className="form-body">
        <div className="form-group">
          <input
            className={`form-input ${errors.title ? 'input-error' : ''}`}
            type="text"
            value={title}
            onChange={e => {
              setTitle(e.target.value);
              if (errors.title) setErrors({});
            }}
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
        </div>
        <div className="form-group">
          <textarea
            className="form-input form-textarea"
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="status-selector">
          <button
            className="status-dropdown-btn"
            onClick={() => setDropdownOpen(o => !o)}
          >
            <span className="status-dot" style={{ background: STATUS_COLORS[status] }} />
            {status}
            <span className="chevron">{dropdownOpen ? '▲' : '▼'}</span>
          </button>
          {dropdownOpen && (
            <div className="status-dropdown animate-fade-in">
              {STATUS_OPTIONS.map(opt => (
                <div
                  key={opt}
                  className={`status-option ${status === opt ? 'selected' : ''}`}
                  onClick={() => {
                    setStatus(opt);
                    setDropdownOpen(false);
                  }}
                >
                  <span className="status-dot" style={{ background: STATUS_COLORS[opt] }} />
                  {opt}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-actions">
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button className="btn-update" onClick={handleUpdate}>Update</button>
        </div>
      </div>
    </div>
  );
};

export default EditTaskForm;
