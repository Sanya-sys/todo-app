import React, { useState } from 'react';
import './AddTaskForm.css';

interface AddTaskFormProps {
  onAdd: (title: string, description: string) => void;
  onCancel: () => void;
}

const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAdd, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ title?: string }>({});

  const handleSubmit = () => {
    if (!title.trim()) {
      setErrors({ title: 'Title is required' });
      return;
    }
    onAdd(title.trim(), description.trim());
    setTitle('');
    setDescription('');
    setErrors({});
  };

  return (
    <div className="add-task-form animate-slide-in">
      <div className="form-header">
        <button className="back-btn" onClick={onCancel}>
          <span className="back-arrow">←</span> Add Task
        </button>
      </div>
      <div className="form-body">
        <div className="form-group">
          <input
            className={`form-input ${errors.title ? 'input-error' : ''}`}
            type="text"
            placeholder="Enter the title"
            value={title}
            onChange={e => {
              setTitle(e.target.value);
              if (errors.title) setErrors({});
            }}
            autoFocus
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
        </div>
        <div className="form-group">
          <textarea
            className="form-input form-textarea"
            placeholder="Enter the description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
          />
        </div>
        <div className="form-actions">
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button className="btn-add" onClick={handleSubmit}>ADD</button>
        </div>
      </div>
    </div>
  );
};

export default AddTaskForm;
