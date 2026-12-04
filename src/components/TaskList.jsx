import { useRef, useState } from "react";
import { useTasks } from "../Context/UseContext.jsx";
import TaskItem from "./TaskItem";

function TaskList() {
  const { state, dispatch } = useTasks();
  const searchRef = useRef(null);
  const [filter, setFilter] = useState("all");

  function handleSearch() {
    dispatch({ type: "SET_SEARCH", payload: searchRef.current.value });
  }

  function handleClear() {
    searchRef.current.value = "";
    dispatch({ type: "SET_SEARCH", payload: "" });
    searchRef.current.focus();
  }

  const filteredTasks = state.tasks.filter((task) => {
    const matchesSearch = task.text
      .toLowerCase()
      .includes(state.search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "pending" && !task.completed);
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <div className="task-toolbar">
        <div className="filters" aria-label="Filter tasks">
          {[
            ["all", "All"],
            ["pending", "Pending"],
            ["completed", "Completed"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={filter === value ? "active" : ""}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="search-control">
          <input
            ref={searchRef}
            className="search"
            type="search"
            placeholder="Search tasks..."
            aria-label="Search tasks"
            onChange={handleSearch}
          />
          <button className="search-clear" type="button" onClick={handleClear}>
            Clear
          </button>
        </div>
      </div>

      <div className="list-heading">
        <h3>Your list</h3>
        <span>{filteredTasks.length} {filteredTasks.length === 1 ? "task" : "tasks"}</span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty">
          <div className="empty-icon" aria-hidden="true">✓</div>
          <h3>{state.tasks.length === 0 ? "Nothing here yet" : "No tasks found"}</h3>
          <p>
            {state.tasks.length === 0
              ? "Add a task above to get started."
              : "Try another search or filter."}
          </p>
        </div>
      ) : (
        <ul className="tasks">
          {filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;