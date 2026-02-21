// components/TaskItem/TaskItem.tsx
import React from 'react';
import { TaskItemProps, TaskStatus } from '../../types';

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onStatusChange,
  onDelete,
}) => {
  const getStatusStyles = (status: TaskStatus): string => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500 hover:bg-yellow-600 text-white';
      case 'in-progress':
        return 'bg-blue-500 hover:bg-blue-600 text-white';
      case 'completed':
        return 'bg-green-500 hover:bg-green-600 text-white';
      default:
        return 'bg-gray-500 hover:bg-gray-600 text-white';
    }
  };

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'low':
        return 'text-green-500';
      case 'medium':
        return 'text-orange-500';
      case 'high':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-4 hover:bg-gray-700 transition-colors">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="text-white text-lg font-semibold mb-1">{task.title}</h3>
          <p className="text-gray-400 text-sm mb-2">{task.description}</p>
          <div className="flex items-center gap-4 text-sm">
            <span className={getPriorityColor(task.priority)}>
              Priority: {task.priority}
            </span>
            <span className="text-gray-400">Due: {formatDate(task.dueDate)}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          className={`px-4 py-2 rounded-lg font-medium cursor-pointer transition-colors ${getStatusStyles(task.status)}`}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        
        <button
          onClick={() => onDelete(task.id)}
          className="px-4 py-2 text-red-500 hover:text-red-600 hover:bg-red-50 hover:bg-opacity-10 rounded-lg transition-colors font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
