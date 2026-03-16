import { Stack, Text, Title } from "@mantine/core";
import type { Todo } from "../../types/todo";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

function TodoList({ todos, setTodos }: TodoListProps) {
  return (
    <Stack gap="sm">
      <Title order={4}>Todo List</Title>
      <Stack gap="xs">
        {todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} setTodos={setTodos} />
          ))
        ) : (
          <Text c="dimmed">No todos available.</Text>
        )}
      </Stack>
    </Stack>
  );
}

export default TodoList;
