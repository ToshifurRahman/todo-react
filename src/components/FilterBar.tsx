import { SegmentedControl, Stack, Text } from "@mantine/core";
import type { FilterBarProps } from "../types/todo";

function FilterBar({ filter, setFilter }: FilterBarProps) {
  return (
    <Stack gap={6}>
      <Text size="sm" fw={500}>
        Filter todos
      </Text>
      <SegmentedControl
        fullWidth
        radius="md"
        value={filter}
        onChange={(value) =>
          setFilter(value as "all" | "completed" | "remaining")
        }
        data={[
          { label: "All", value: "all" },
          { label: "Completed", value: "completed" },
          { label: "Remaining", value: "remaining" },
        ]}
      />
    </Stack>
  );
}

export default FilterBar;
