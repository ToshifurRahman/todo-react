export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: Priority;
}

type Priority = "low" | "medium" | "high";
