
export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // ISO string for date
  isCompleted: boolean;
}

export type QuadrantId = 'q1' | 'q2' | 'q3' | 'q4';

export interface QuadrantInfo {
    id: QuadrantId;
    title: string;
    description: string;
    color: string;
    textColor: string;
    borderColor: string;
}

export interface ModalState {
  isOpen: boolean;
  quadrantId: QuadrantId | null;
  task: Task | null; // null for 'add' mode, existing task for 'edit' mode
}
