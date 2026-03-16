import type { Todo } from "../../types/todo";

type TodoInputProps = {
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

function TodoInput({ setTodos }: TodoInputProps) {
  return (
    <form
      action=""
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const title = (form.elements.namedItem("title") as HTMLInputElement)
          .value;
        const priority = (
          form.elements.namedItem("priority") as HTMLSelectElement
        ).value;
        if (title !== "") {
          const newTodo: Todo = {
            id: Date.now(),
            title,
            completed: false,
            priority: priority as "low" | "medium" | "high",
          };
          setTodos((prevTodos) => [...prevTodos, newTodo]);
          form.reset();
        } else {
          alert("Please enter a title for the todo.");
        }
      }}
    >
      <input type="text" placeholder="Add a new todo..." name="title" />
      <select name="priority" id="priority">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoInput;
