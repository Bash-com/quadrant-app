
import { QuadrantInfo } from './types';

export const QUADRANTS: QuadrantInfo[] = [
  { 
    id: 'q1', 
    title: 'Quadrant 1', 
    description: 'Urgent & Important', 
    color: 'bg-q1-light dark:bg-q1-dark',
    textColor: 'text-red-900 dark:text-red-100',
    borderColor: 'border-red-400 dark:border-red-600'
  },
  { 
    id: 'q2', 
    title: 'Quadrant 2', 
    description: 'Not Urgent & Important', 
    color: 'bg-q2-light dark:bg-q2-dark',
    textColor: 'text-green-900 dark:text-green-100',
    borderColor: 'border-green-400 dark:border-green-600'
  },
  { 
    id: 'q3', 
    title: 'Quadrant 3', 
    description: 'Urgent & Not Important', 
    color: 'bg-q3-light dark:bg-q3-dark',
    textColor: 'text-yellow-900 dark:text-yellow-100',
    borderColor: 'border-yellow-400 dark:border-yellow-600'
  },
  { 
    id: 'q4', 
    title: 'Quadrant 4', 
    description: 'Not Urgent & Not Important',
    color: 'bg-q4-light dark:bg-q4-dark',
    textColor: 'text-blue-900 dark:text-blue-100',
    borderColor: 'border-blue-400 dark:border-blue-600'
  },
];
