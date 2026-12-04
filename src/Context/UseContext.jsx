import { createContext, useContext, useReducer } from "react";
import { taskReducer, initialState } from "../Reducer/UseReducer.jsx";

// Create an empty "box" (context) to hold shared data
const TaskContext = createContext();

// The Provider fills the box and shares it with every component inside it
export function TaskProvider({ children }) {
  // useReducer gives us:
  //   state    = current data { tasks, search }
  //   dispatch = a function to send actions to the reducer
  const [state, dispatch] = useReducer(taskReducer, initialState);

  return (
    // value = what every child component can access
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

// Custom hook: components write useTasks() instead of useContext(TaskContext)
export function useTasks() {
  return useContext(TaskContext);
}
