import { Button, Group, NativeSelect, TextInput } from "@mantine/core";
import type { Todo, TodoInputProps } from "../../types/todo";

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
      <Group align="end" wrap="nowrap">
        <TextInput
          style={{ flexGrow: 1 }}
          type="text"
          placeholder="Add a new todo..."
          name="title"
          label="Todo"
          radius="md"
          required
        />
        <NativeSelect
          name="priority"
          label="Priority"
          defaultValue="medium"
          radius="md"
          data={[
            { value: "low", label: "Low" },
            { value: "medium", label: "Medium" },
            { value: "high", label: "High" },
          ]}
        />
        <Button type="submit" radius="md">
          Add
        </Button>
      </Group>
    </form>
  );
}

export default TodoInput;
