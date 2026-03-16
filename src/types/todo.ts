export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: Priority;
}

type Priority = "low" | "medium" | "high";

export type TodoItemProps = {
  todo: Todo;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

export type TodoEditProps = {
  todo: Todo;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  onCancel: () => void;
};
