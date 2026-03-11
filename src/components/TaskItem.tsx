import React, { useState } from 'react';
import type { Task, TaskStatus } from '../types';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  formatDate: (dateStr: string) => string;
}

const STATUS_COLORS: Record<TaskStatus, string> = {
  'Pending': '#888',
  'In Progress': '#f5a623',
  'Completed': '#27ae60',
};

const getInitial = (title: string) => title.charAt(0).toUpperCase();

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete, formatDate }) => {
  const [hovered, setHovered] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => onDelete(task.id), 300);
  };

  return (
    <div
      className={`task-item ${deleting ? 'task-item-exit' : 'task-item-enter'}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="task-avatar">
        <span>{getInitial(task.title)}</span>
      </div>
      <div className="task-content">
        <div className="task-top-row">
          <span className={`task-title ${task.status === 'Completed' ? 'task-completed' : ''}`}>
            {task.title}
          </span>
          <span className="task-status-badge" style={{ color: STATUS_COLORS[task.status] }}>
            <span className="status-dot-sm" style={{ background: STATUS_COLORS[task.status] }} />
            {task.status}
          </span>
        </div>
        <p className={`task-description ${task.status === 'Completed' ? 'task-completed' : ''}`}>
          {task.description}
        </p>
        <div className="task-bottom-row">
          <span className="task-date">{formatDate(task.createdAt)}</span>
          {hovered && (
            <div className="task-actions animate-fade-in">
              <button className="action-btn edit-btn" title="Edit" onClick={() => onEdit(task)}>
                ✏️
              </button>
              <button className="action-btn delete-btn" title="Delete" onClick={handleDelete}>
                🗑️
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
