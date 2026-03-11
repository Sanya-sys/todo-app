import React from 'react';
import type { Task, TaskStatus, FilterType } from '../types';
import TaskGroup from './TaskGroup';
import './TaskList.css';

interface TaskListProps {
  groupedTasks: Record<TaskStatus, Task[]>;
  filter: FilterType;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onFilterChange: (f: FilterType) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onAddClick: () => void;
  formatDate: (dateStr: string) => string;
}

const FILTER_OPTIONS: FilterType[] = ['All', 'In Progress', 'Pending', 'Completed'];
const STATUS_ORDER: TaskStatus[] = ['In Progress', 'Pending', 'Completed'];

const TaskList: React.FC<TaskListProps> = ({
  groupedTasks,
  filter,
  searchQuery,
  onSearchChange,
  onFilterChange,
  onEdit,
  onDelete,
  onAddClick,
  formatDate,
}) => {
  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <span className="app-title">TODO APP</span>
      </div>

      <div className="task-list-toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search To-Do"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
          />
        </div>
        <div className="filter-tabs">
          {FILTER_OPTIONS.map(f => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => onFilterChange(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="task-groups">
        {STATUS_ORDER.map(status => {
          if (filter !== 'All' && filter !== status) return null;
          return (
            <TaskGroup
              key={status}
              status={status}
              tasks={groupedTasks[status]}
              onEdit={onEdit}
              onDelete={onDelete}
              formatDate={formatDate}
            />
          );
        })}
      </div>

      <button className="fab" onClick={onAddClick} title="Add Task">
        +
      </button>
    </div>
  );
};

export default TaskList;
