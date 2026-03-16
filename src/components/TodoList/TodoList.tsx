import type { Todo } from "../../types/todo";

type TodoListProps = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

function TodoList({ todos, setTodos }: TodoListProps) {
  return (
    <div>
      <h2>Todo List</h2>
      <ul>
        {todos.length > 0 ? (
          todos.map((todo) => (
            <li key={todo.id}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => {
                  setTodos((prevTodos) =>
                    prevTodos.map((t) =>
                      t.id === todo.id ? { ...t, completed: !t.completed } : t,
                    ),
                  );
                }}
              />
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.title} - {todo.priority} -{" "}
              </span>
              <button
              // onClick={() => {
              //   const newTitle = prompt("Edit todo title:", todo.title);
              //   const priority = prompt("Edit todo priority", todo.priority);
              //   if (newTitle !== null && newTitle.trim() !== "") {
              //     setTodos((prevTodos) =>
              //       prevTodos.map((t) =>
              //         t.id === todo.id ? { ...t, title: newTitle } : t,
              //       ),
              //     );
              //   }
              //   if (priority !== null && priority.trim() !== "") {
              //     setTodos((prevTodos) =>
              //       prevTodos.map((t) =>
              //         t.id === todo.id
              //           ? {
              //               ...t,
              //               priority: priority as "low" | "medium" | "high",
              //             }
              //           : t,
              //       ),
              //     );
              //   }
              // }}
              >
                Edit
              </button>
              <button
                onClick={() => {
                  setTodos((prevTodos) =>
                    prevTodos.filter((t) => t.id !== todo.id),
                  );
                }}
              >
                Delete
              </button>
            </li>
          ))
        ) : (
          <p>No todos available.</p>
        )}
      </ul>
    </div>
  );
}

export default TodoList;
