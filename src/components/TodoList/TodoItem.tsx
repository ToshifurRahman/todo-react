import {
  ActionIcon,
  Badge,
  Button,
  Checkbox,
  Group,
  NativeSelect,
  Paper,
  Text,
  TextInput,
} from "@mantine/core";
import { useState } from "react";
import type { TodoItemProps } from "../../types/todo";

function TodoItem({ todo, setTodos }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const priorityColor =
    todo.priority === "high"
      ? "red"
      : todo.priority === "medium"
        ? "yellow"
        : "green";

  return (
    <Paper withBorder p="sm" radius="md">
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
          <Group align="end" wrap="nowrap">
            <TextInput
              style={{ flexGrow: 1 }}
              type="text"
              defaultValue={todo.title}
              name="title"
              label="Title"
              radius="md"
              required
            />
            <NativeSelect
              name="priority"
              defaultValue={todo.priority}
              label="Priority"
              radius="md"
              data={[
                { value: "low", label: "Low" },
                { value: "medium", label: "Medium" },
                { value: "high", label: "High" },
              ]}
            />
            <Button type="submit" radius="md">
              Save
            </Button>
            <Button
              type="button"
              variant="default"
              onClick={() => setIsEditing(false)}
              radius="md"
            >
              Cancel
            </Button>
          </Group>
        </form>
      ) : (
        <Group justify="space-between" wrap="nowrap">
          <Group wrap="nowrap" style={{ flexGrow: 1 }}>
            <Checkbox
              checked={todo.completed}
              onChange={() => {
                setTodos((prevTodos) =>
                  prevTodos.map((t) =>
                    t.id === todo.id ? { ...t, completed: !t.completed } : t,
                  ),
                );
              }}
              aria-label={`Mark ${todo.title} as completed`}
            />
            <div>
              <Text td={todo.completed ? "line-through" : undefined}>
                {todo.title}
              </Text>
              <Badge size="sm" color={priorityColor} variant="light">
                {todo.priority}
              </Badge>
            </div>
          </Group>
          <Group gap="xs" wrap="nowrap">
            <Button
              variant="light"
              size="xs"
              onClick={() => setIsEditing(true)}
              radius="md"
            >
              Edit
            </Button>
            <ActionIcon
              color="red"
              variant="light"
              onClick={() => {
                setTodos((prevTodos) =>
                  prevTodos.filter((t) => t.id !== todo.id),
                );
              }}
              aria-label={`Delete ${todo.title}`}
            >
              ×
            </ActionIcon>
          </Group>
        </Group>
      )}
    </Paper>
  );
}

export default TodoItem;
