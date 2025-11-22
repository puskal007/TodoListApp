export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface ToDoFormProps {
  addTask: (taskText: string) => boolean;
}

export interface ToDoListProps {
  tasks: Task[];
  removeTask: (index: number) => void;
  toggleTask: (id: string) => void;
}
