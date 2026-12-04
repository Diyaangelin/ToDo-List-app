import { useState } from "react";
import { useTasks } from "../Context/UseContext.jsx";

function AddTask() {
  // dispatch lets us send actions to the reducer
  const { dispatch } = useTasks();

  // text = what is typed in the box, setText = function to change it
  const [text, setText] = useState("");

  function handleAdd(event) {
    event.preventDefault();
    if (text.trim() === "") return;
    dispatch({ type: "ADD_TASK", payload: text.trim() });
    setText("");
  }

  return (
    <form className="task-form" onSubmit={handleAdd}>
      <input
        type="text"
        placeholder="Enter a new task..."
        aria-label="New task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="add-btn" type="submit">
        + Add task
      </button>
    </form>
  );
}

export default AddTask;