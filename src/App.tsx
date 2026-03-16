import { useState } from "react";
import "./App.css";
import FilterBar from "./components/FilterBar";
import TodoInput from "./components/TodoList/TodoInput";
import TodoList from "./components/TodoList/TodoList";
import type { Todo } from "./types/todo";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"all" | "completed" | "remaining">(
    "all",
  );

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "remaining") return !todo.completed;
    return todo.completed;
  });

  return (
    <>
      <h2>Welcome to TODO App</h2>
      <TodoInput setTodos={setTodos} />
      <FilterBar filter={filter} setFilter={setFilter} />
      <TodoList todos={filteredTodos} setTodos={setTodos} />
    </>
  );
}

export default App;
