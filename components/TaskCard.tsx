
import React from 'react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  onToggleComplete: () => void;
}

const EditIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
  </svg>
);

const TrashIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);


const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const isOverdue = !task.isCompleted && new Date(task.deadline) < new Date();
  const deadlineDate = new Date(task.deadline);
  // Adjust for timezone offset to show the correct selected date
  const displayDate = new Date(deadlineDate.getTime() + deadlineDate.getTimezoneOffset() * 60000);

  return (
    <div className="bg-white/80 dark:bg-black/30 rounded-lg p-2.5 shadow-sm transition-all duration-200 hover:shadow-md">
      <div className="flex items-start">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={onToggleComplete}
          className="mt-1 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
        />
        <div className="ml-3 flex-1">
          <p className={`font-bold text-sm ${task.isCompleted ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>
            {task.title}
          </p>
          <p className={`text-xs mt-1 ${isOverdue ? 'text-red-600 dark:text-red-400 font-semibold' : 'text-gray-500 dark:text-gray-300'}`}>
            Due: {displayDate.toLocaleDateString()}
          </p>
        </div>
        <div className="flex-shrink-0 flex items-center space-x-1 ml-2">
          <button onClick={onEdit} className="p-1 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <EditIcon className="w-4 h-4" />
          </button>
          <button onClick={onDelete} className="p-1 text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
