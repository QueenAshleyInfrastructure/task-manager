// components/TaskFilter/TaskFilter.tsx
import React, { useState } from 'react';
import { TaskFilterProps, TaskStatus } from '../../types';

export const TaskFilter: React.FC<TaskFilterProps> = ({ onFilterChange }) => {
  const [statusFilter, setStatusFilter] = useState<TaskStatus | ''>('');
  const [priorityFilter, setPriorityFilter] = useState<'low' | 'medium' | 'high' | ''>('');

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as TaskStatus | '';
    setStatusFilter(value);
    onFilterChange({
      status: value || undefined,
      priority: priorityFilter || undefined,
    });
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as 'low' | 'medium' | 'high' | '';
    setPriorityFilter(value);
    onFilterChange({
      status: statusFilter || undefined,
      priority: value || undefined,
    });
  };

  return (
    <div className="flex gap-4 mb-6">
      <div className="flex-1">
        <label htmlFor="status-filter" className="block text-sm font-medium text-gray-300 mb-2">
          Status
        </label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={handleStatusChange}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg border-none cursor-pointer hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      
      <div className="flex-1">
        <label htmlFor="priority-filter" className="block text-sm font-medium text-gray-300 mb-2">
          Priority
        </label>
        <select
          id="priority-filter"
          value={priorityFilter}
          onChange={handlePriorityChange}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg border-none cursor-pointer hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
    </div>
  );
};

export default TaskFilter;
