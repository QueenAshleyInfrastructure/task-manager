# Task Manager - Lab 9.3

A React TypeScript task management application that demonstrates dynamic list rendering, proper key usage, conditional rendering, and component composition.

## Overview

This project implements a complete task management interface with the following features:
- Display a list of tasks with proper key management
- Filter tasks by status and priority
- Update task status dynamically
- Delete tasks
- Visual feedback based on task properties (status and priority)
- Responsive design with Tailwind CSS

## Components

### TaskList
The main component that manages and displays a list of tasks. It handles filtering and coordinates between TaskItem and TaskFilter components.

**Props:**
- `tasks: Task[]` - Array of task objects
- `onStatusChange: (taskId: string, newStatus: TaskStatus) => void` - Callback for status updates
- `onDelete: (taskId: string) => void` - Callback for task deletion

### TaskItem
Displays individual task information with conditional styling based on status and priority.

**Props:**
- `task: Task` - The task object to display
- `onStatusChange: (taskId: string, newStatus: TaskStatus) => void` - Callback for status updates
- `onDelete: (taskId: string) => void` - Callback for task deletion

**Features:**
- Status dropdown with color-coded buttons (yellow for pending, blue for in-progress, green for completed)
- Priority display with color coding (green for low, orange for medium, red for high)
- Formatted due date display
- Hover effects and transitions

### TaskFilter
Allows filtering tasks by status and/or priority.

**Props:**
- `onFilterChange: (filters: { status?: TaskStatus; priority?: 'low' | 'medium' | 'high' }) => void` - Callback when filters change

## TypeScript Interfaces

All types are defined in `src/types/index.ts`:

```typescript
export type TaskStatus = 'pending' | 'in-progress' | 'completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
}
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`) to view the application.

### Build

```bash
npm run build
```

## Example Usage

```tsx
import TaskList from './components/TaskList/TaskList';
import { Task, TaskStatus } from './types';

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Task 1',
      description: 'Description 1',
      status: 'pending',
      priority: 'low',
      dueDate: '2023-12-31',
    },
    // ... more tasks
  ]);

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const handleDelete = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  return (
    <TaskList
      tasks={tasks}
      onStatusChange={handleStatusChange}
      onDelete={handleDelete}
    />
  );
}
```

## Features Implemented

✅ List rendering with proper key management  
✅ Filtering by status and priority  
✅ Conditional rendering based on task properties  
✅ TypeScript interfaces for type safety  
✅ Component composition and prop handling  
✅ Visual feedback (hover states, color coding)  
✅ Responsive design  

## Project Structure

```
src/
├── components/
│   ├── TaskList/
│   │   └── TaskList.tsx
│   ├── TaskItem/
│   │   └── TaskItem.tsx
│   └── TaskFilter/
│       └── TaskFilter.tsx
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Technologies Used

- React 19.2.0
- TypeScript 5.9.3
- Vite 7.3.1
- Tailwind CSS 4.1.18
