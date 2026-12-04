import "./app.css";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import TaskStats from "./components/TaskStats";
import TaskList from "./components/TaskList";

function App() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="app">
      <Header />
      <main className="container">
        <section className="welcome">
          <div>
            <p className="greeting">YOUR DAILY DASHBOARD</p>
            <h1>Stay on top of your tasks</h1>
            <p className="subtitle">A little progress each day adds up.</p>
          </div>
          <div className="today">
            <span>Today</span>
            <strong>{today}</strong>
          </div>
        </section>

        <TaskStats />

        <section className="task-panel">
          <div className="panel-heading">
            <h2>My tasks</h2>
            <p>Write it down, then make it happen.</p>
          </div>
          <AddTask />
          <TaskList />
        </section>

        <footer>One task at a time.</footer>
      </main>
    </div>
  );
}

export default App;