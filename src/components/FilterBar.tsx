type FilterBarProps = {
  filter: "all" | "completed" | "remaining";
  setFilter: React.Dispatch<
    React.SetStateAction<"all" | "completed" | "remaining">
  >;
};

function FilterBar({ filter, setFilter }: FilterBarProps) {
  return (
    <div>
      <select
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value as "all" | "completed" | "remaining")
        }
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="remaining">Remaining</option>
      </select>
    </div>
  );
}

export default FilterBar;
