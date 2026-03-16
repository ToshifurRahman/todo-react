import { useEffect, useState } from "react";
import CongratsMessage from "./components/CongratsMessage";
import FilterBar from "./components/FilterBar";
import TodoInput from "./components/TodoList/TodoInput";
import TodoList from "./components/TodoList/TodoList";
import type { Todo } from "./types/todo";

import {
  Container,
  MantineProvider,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const stored = localStorage.getItem("todos");
    try {
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Failed to parse todos from localStorage", e);
      return [];
    }
  });
  const [filter, setFilter] = useState<"all" | "completed" | "remaining">(
    "all",
  );

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "remaining") return !todo.completed;
    return todo.completed;
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <MantineProvider defaultColorScheme="dark">
      <Container size="sm" py="xl">
        <Paper withBorder shadow="md" p="lg" radius="lg">
          <Stack gap="md">
            <div style={{ textAlign: "center" }}>
              <Title order={2}>TODO App</Title>
              <Text c="dimmed" size="sm">
                Manage your tasks with quick actions and clean filters.
              </Text>
            </div>
            <TodoInput setTodos={setTodos} />
            <FilterBar filter={filter} setFilter={setFilter} />
            <TodoList todos={filteredTodos} setTodos={setTodos} />
            {todos.length > 0 && todos.every((todo) => todo.completed) && (
              <CongratsMessage />
            )}
          </Stack>
        </Paper>
      </Container>
    </MantineProvider>
  );
}

export default App;
