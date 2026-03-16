import { useState } from "react";
import "./App.css";
import type { Todo } from "./types/todo";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  return (
    <>
      <h2>Welcome to TODO App</h2>
    </>
  );
}

export default App;
