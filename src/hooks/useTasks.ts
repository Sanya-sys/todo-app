import { useState, useEffect } from 'react';
import type { Task, TaskStatus, FilterType } from '../types';

const STORAGE_KEY = 'todo-app-tasks';

const generateId = () => Math.random().toString(36).substr(2, 9) + Date.now().toString(36);

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
};

const loadFromStorage = (): Task[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (tasks: Task[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(loadFromStorage);
  const [filter, setFilter] = useState<FilterType>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    saveToStorage(tasks);
  }, [tasks]);

  const addTask = (title: string, description: string) => {
    const newTask: Task = {
      id: generateId(),
      title,
      description,
      status: 'In Progress',
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (id: string, title: string, description: string, status: TaskStatus) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, title, description, status } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const getFilteredTasks = () => {
    return tasks.filter(task => {
      const matchesFilter = filter === 'All' || task.status === filter;
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  };

  const getGroupedTasks = () => {
    const filtered = getFilteredTasks();
    const groups: Record<TaskStatus, Task[]> = {
      'In Progress': [],
      'Pending': [],
      'Completed': [],
    };
    filtered.forEach(task => {
      groups[task.status].push(task);
    });
    return groups;
  };

  return {
    tasks,
    filter,
    searchQuery,
    setFilter,
    setSearchQuery,
    addTask,
    updateTask,
    deleteTask,
    getGroupedTasks,
    formatDate,
  };
};
