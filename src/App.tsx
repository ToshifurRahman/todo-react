import { useEffect, useState } from "react";
import "./App.css";
import CongratsMessage from "./components/CongratsMessage";
import FilterBar from "./components/FilterBar";
import TodoInput from "./components/TodoList/TodoInput";
import TodoList from "./components/TodoList/TodoList";
import type { Todo } from "./types/todo";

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
    <>
      <h2>Welcome to TODO App</h2>
      <TodoInput setTodos={setTodos} />
      <FilterBar filter={filter} setFilter={setFilter} />
      <TodoList todos={filteredTodos} setTodos={setTodos} />
      {todos.length > 0 && todos.every((todo) => todo.completed) && (
        <CongratsMessage />
      )}
    </>
  );
}

export default App;
