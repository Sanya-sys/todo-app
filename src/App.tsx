import React, { useState } from 'react';
import type { Task } from './types';
import { useTasks } from './hooks/useTasks';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import EditTaskForm from './components/EditTaskForm';
import './App.css';

type View = 'list' | 'add' | 'edit';

const App: React.FC = () => {
  const {
    filter,
    searchQuery,
    setFilter,
    setSearchQuery,
    addTask,
    updateTask,
    deleteTask,
    getGroupedTasks,
    formatDate,
  } = useTasks();

  const [view, setView] = useState<View>('list');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleAddTask = (title: string, description: string) => {
    addTask(title, description);
    setView('list');
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setView('edit');
  };

  const handleUpdateTask = (id: string, title: string, description: string, status: import('./types').TaskStatus): void => {
    updateTask(id, title, description, status);
    setView('list');
    setEditingTask(null);
  };

  return (
    <div className="app-wrapper">
      <div className="app-card">
        {view === 'list' && (
          <TaskList
            groupedTasks={getGroupedTasks()}
            filter={filter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onFilterChange={setFilter}
            onEdit={handleEditTask}
            onDelete={deleteTask}
            onAddClick={() => setView('add')}
            formatDate={formatDate}
          />
        )}
        {view === 'add' && (
          <AddTaskForm
            onAdd={handleAddTask}
            onCancel={() => setView('list')}
          />
        )}
        {view === 'edit' && editingTask && (
          <EditTaskForm
            task={editingTask}
            onUpdate={handleUpdateTask}
            onCancel={() => {
              setView('list');
              setEditingTask(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default App;
