// components/TaskList/TaskList.tsx
import React, { useState, useMemo } from 'react';
import { TaskListProps, Task, TaskStatus } from '../../types';
import TaskItem from '../TaskItem/TaskItem';
import TaskFilter from '../TaskFilter/TaskFilter';

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onStatusChange,
  onDelete,
}) => {
  const [filters, setFilters] = useState<{
    status?: TaskStatus;
    priority?: 'low' | 'medium' | 'high';
  }>({});

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus = !filters.status || task.status === filters.status;
      const matchesPriority = !filters.priority || task.priority === filters.priority;
      return matchesStatus && matchesPriority;
    });
  }, [tasks, filters]);

  const handleFilterChange = (newFilters: {
    status?: TaskStatus;
    priority?: 'low' | 'medium' | 'high';
  }) => {
    setFilters(newFilters);
  };

  return (
    <div className="w-full">
      <TaskFilter onFilterChange={handleFilterChange} />
      
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <p>No tasks found matching the selected filters.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
