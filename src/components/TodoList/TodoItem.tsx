import { useState } from "react";
import type { TodoItemProps } from "../../types/todo";

function TodoItem({ todo, setTodos }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div>
      {isEditing ? (
        <form
          action=""
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            setTodos((prevTodos) =>
              prevTodos.map((t) =>
                t.id === todo.id
                  ? {
                      ...t,
                      title: formData.get("title") as string,
                      priority: formData.get("priority") as
                        | "low"
                        | "medium"
                        | "high",
                    }
                  : t,
              ),
            );
            setIsEditing(false);
          }}
        >
          <input type="text" defaultValue={todo.title} name="title" />
          <select name="priority" defaultValue={todo.priority}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button type="submit">Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <>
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
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button
            onClick={() => {
              setTodos((prevTodos) =>
                prevTodos.filter((t) => t.id !== todo.id),
              );
            }}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default TodoItem;
