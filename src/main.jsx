import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import App from "./app.jsx";
import { TaskProvider } from "./Context/UseContext.jsx";

// Find the <div id="root"> in index.html and render our app inside it
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Wrapping App with TaskProvider lets every component use the shared tasks */}
    <TaskProvider>
      <App />
    </TaskProvider>
  </StrictMode>
);