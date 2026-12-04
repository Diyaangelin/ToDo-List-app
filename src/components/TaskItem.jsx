import { useState } from "react";
import { useTasks } from "../Context/UseContext.jsx";

// Receives ONE task as a prop from TaskList
function TaskItem({ task }) {
  const { dispatch } = useTasks();

  // isEditing = are we in edit mode? (false = normal view)
  const [isEditing, setIsEditing] = useState(false);

  // editText = the text inside the edit box, starts with the current task text
  const [editText, setEditText] = useState(task.text);

  function handleSave() {
    if (editText.trim() === "") return; // do not allow an empty task

    // Tell the reducer to update this task's text
    dispatch({
      type: "EDIT_TASK",
      payload: { id: task.id, text: editText.trim() },
    });

    setIsEditing(false); // go back to normal view
  }

  function handleCancel() {
    setEditText(task.text);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <li className="task-item">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => dispatch({ type: "TOGGLE_TASK", payload: task.id })}
          aria-label={`Mark ${task.text} ${task.completed ? "pending" : "completed"}`}
        />
        <div className="task-details">
          <input
            className="task-edit-input"
            type="text"
            value={editText}
            aria-label="Edit task"
            onChange={(e) => setEditText(e.target.value)}
          />
        </div>
        <div className="actions">
          <button className="edit-btn" type="button" onClick={handleSave}>Save</button>
          <button className="delete-btn" type="button" onClick={handleCancel}>Cancel</button>
        </div>
      </li>
    );
  }

  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => dispatch({ type: "TOGGLE_TASK", payload: task.id })}
        aria-label={`Mark ${task.text} ${task.completed ? "pending" : "completed"}`}
      />
      <div className="task-details">
        <span className={task.completed ? "task-title done" : "task-title"}>
          {task.text}
        </span>
        <small>{task.completed ? "Completed" : "In progress"}</small>
      </div>
      <div className="actions">
        <button
          className="edit-btn"
          type="button"
          aria-label={`Edit ${task.text}`}
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
        <button
          className="delete-btn"
          type="button"
          aria-label={`Delete ${task.text}`}
          onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;