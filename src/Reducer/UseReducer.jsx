// Starting data of the app.
// tasks = the list, search = the text typed in the search box
export const initialState = {
  tasks: [],
  search: "",
};

// A reducer takes the current state and an action, and returns the NEW state.
export function taskReducer(state, action) {
  switch (action.type) {
    // CREATE: add a new task to the end of the list
    case "ADD_TASK":
      return {
        ...state, // keep everything else in state (like search)
        tasks: [
          ...state.tasks, //copy all the old tasks
          {
            id: Date.now(), // current time works as a unique id
            text: action.payload, // the text the user typed
            completed: false, // a new task is not done yet
          },
        ],
      };

    // UPDATE: change the text of one task
    case "EDIT_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id // is this the task we are editing?
            ? { ...task, text: action.payload.text } // yes: copy it, replace the text
            : task // no: leave it as it is
        ),
      };

    // UPDATE: flip completed between true and false
    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        ),
      };

    // DELETE: keep every task except the one with this id
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    // SEARCH: remember what the user typed in the search box
    case "SET_SEARCH":
      return {
        ...state,
        search: action.payload,
      };

    // Unknown action: return the state unchanged
    default:
      return state;
  }
}