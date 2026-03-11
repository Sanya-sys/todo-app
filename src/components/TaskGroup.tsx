import React, { useState } from 'react';
import type { Task, TaskStatus } from '../types';
import TaskItem from './TaskItem';
import './TaskGroup.css';

interface TaskGroupProps {
  status: TaskStatus;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  formatDate: (dateStr: string) => string;
}

const TaskGroup: React.FC<TaskGroupProps> = ({ status, tasks, onEdit, onDelete, formatDate }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="task-group">
      <button
        className="group-header"
        onClick={() => setCollapsed(c => !c)}
      >
        <span className="group-title">
          {status} ({tasks.length})
        </span>
        <span className={`group-chevron ${collapsed ? 'collapsed' : ''}`}>▲</span>
      </button>
      {!collapsed && (
        <div className="group-items animate-expand">
          {tasks.length === 0 ? (
            <p className="empty-group">No tasks</p>
          ) : (
            tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                formatDate={formatDate}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default TaskGroup;
