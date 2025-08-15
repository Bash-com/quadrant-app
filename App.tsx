
import React, { useState, useCallback } from 'react';
import { QuadrantId, Task, ModalState } from './types';
import { QUADRANTS } from './constants';
import Quadrant from './components/Quadrant';
import TaskModal from './components/TaskModal';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Record<QuadrantId, Task[]>>({
    q1: [],
    q2: [],
    q3: [],
    q4: [],
  });

  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    quadrantId: null,
    task: null,
  });

  const [focusedQuadrant, setFocusedQuadrant] = useState<QuadrantId | null>(null);

  const handleOpenModal = useCallback((quadrantId: QuadrantId, task: Task | null) => {
    setModalState({ isOpen: true, quadrantId, task });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState({ isOpen: false, quadrantId: null, task: null });
  }, []);

  const handleSaveTask = useCallback((quadrantId: QuadrantId, taskData: Omit<Task, 'id' | 'isCompleted'>, taskId: string | null) => {
    setTasks(prevTasks => {
      const newTasks = { ...prevTasks };
      const targetQuadrant = newTasks[quadrantId];

      if (taskId) { // Editing existing task
        const taskIndex = targetQuadrant.findIndex(t => t.id === taskId);
        if (taskIndex > -1) {
          targetQuadrant[taskIndex] = { ...targetQuadrant[taskIndex], ...taskData };
        }
      } else { // Adding new task
        const newTask: Task = {
          ...taskData,
          id: `${Date.now()}`,
          isCompleted: false,
        };
        targetQuadrant.push(newTask);
      }
      return newTasks;
    });
    handleCloseModal();
  }, [handleCloseModal]);

  const handleDeleteTask = useCallback((quadrantId: QuadrantId, taskId: string) => {
    setTasks(prevTasks => {
      const newTasks = { ...prevTasks };
      newTasks[quadrantId] = newTasks[quadrantId].filter(t => t.id !== taskId);
      return newTasks;
    });
  }, []);

  const handleToggleComplete = useCallback((quadrantId: QuadrantId, taskId: string) => {
    setTasks(prevTasks => {
      const newTasks = { ...prevTasks };
      const targetQuadrant = newTasks[quadrantId];
      const taskIndex = targetQuadrant.findIndex(t => t.id === taskId);
      if (taskIndex > -1) {
        targetQuadrant[taskIndex].isCompleted = !targetQuadrant[taskIndex].isCompleted;
      }
      return newTasks;
    });
  }, []);

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 p-2 md:p-4">
      <main className="max-w-md mx-auto h-[calc(100vh-2rem)] flex flex-col">
        <header className="text-center mb-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Time Management Quadrants</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Organize tasks by urgency and importance.</p>
        </header>

        <div 
          className="flex-grow grid grid-cols-2 grid-rows-2 gap-2 md:gap-4 transition-all duration-300"
          onClick={(e) => { if (e.currentTarget === e.target) setFocusedQuadrant(null);}}
        >
          {QUADRANTS.map(q => (
            <Quadrant
              key={q.id}
              info={q}
              tasks={tasks[q.id]}
              onAddTask={() => handleOpenModal(q.id, null)}
              onEditTask={(task) => handleOpenModal(q.id, task)}
              onDeleteTask={(taskId) => handleDeleteTask(q.id, taskId)}
              onToggleComplete={(taskId) => handleToggleComplete(q.id, taskId)}
              isFocused={focusedQuadrant === q.id}
              onFocus={() => setFocusedQuadrant(q.id)}
              isBlurred={focusedQuadrant !== null && focusedQuadrant !== q.id}
            />
          ))}
        </div>
      </main>
      
      {modalState.isOpen && modalState.quadrantId && (
        <TaskModal
          isOpen={modalState.isOpen}
          onClose={handleCloseModal}
          onSave={(taskData, taskId) => handleSaveTask(modalState.quadrantId!, taskData, taskId)}
          taskToEdit={modalState.task}
        />
      )}
    </div>
  );
};

export default App;
