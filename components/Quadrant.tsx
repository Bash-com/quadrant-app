
import React from 'react';
import { QuadrantInfo, Task } from '../types';
import TaskCard from './TaskCard';

interface QuadrantProps {
  info: QuadrantInfo;
  tasks: Task[];
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
  isFocused: boolean;
  onFocus: () => void;
  isBlurred: boolean;
}

const PlusIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);


const Quadrant: React.FC<QuadrantProps> = ({ info, tasks, onAddTask, onEditTask, onDeleteTask, onToggleComplete, isFocused, onFocus, isBlurred }) => {
  const scaleClass = isFocused ? 'scale-105 z-10' : 'scale-100';
  const blurClass = isBlurred ? 'opacity-50 blur-sm' : 'opacity-100';

  return (
    <div
      onClick={onFocus}
      className={`relative flex flex-col rounded-xl shadow-lg p-3 transition-all duration-300 ease-in-out ${info.color} ${info.textColor} ${scaleClass} ${blurClass}`}
    >
      <div className="flex-shrink-0 mb-2">
        <h2 className="font-bold text-md md:text-lg">{info.title}</h2>
        <p className="text-xs md:text-sm opacity-80">{info.description}</p>
      </div>
      
      <div className="flex-grow overflow-y-auto pr-1 space-y-2">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => onEditTask(task)}
              onDelete={() => onDeleteTask(task.id)}
              onToggleComplete={() => onToggleComplete(task.id)}
            />
          ))
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-xs text-center opacity-60">No tasks yet. Add one!</p>
          </div>
        )}
      </div>

      <button
        onClick={(e) => {
            e.stopPropagation();
            onAddTask();
        }}
        className={`absolute bottom-2 right-2 flex items-center justify-center w-8 h-8 rounded-full ${info.textColor} bg-white/50 dark:bg-black/20 hover:bg-white/70 dark:hover:bg-black/40 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 ${info.borderColor} focus:ring-offset-q1-light dark:focus:ring-offset-q1-dark`}
        aria-label={`Add task to ${info.description}`}
      >
        <PlusIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Quadrant;
