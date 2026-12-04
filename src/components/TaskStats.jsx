import { useTasks } from "../Context/UseContext.jsx";

function TaskStats() {
  const { state } = useTasks();

  const total = state.tasks.length;
  const done = state.tasks.filter((task) => task.completed).length;
  const pending = total - done;

  return (
    <section className="stats" aria-label="Task statistics">
      <article className="stat-card purple">
        <div className="stat-top">
          <span>Total tasks</span>
          <span className="stat-icon" aria-hidden="true">≡</span>
        </div>
        <h2>{total}</h2>
        <p>Tasks on your list</p>
      </article>
      <article className="stat-card green">
        <div className="stat-top">
          <span>Completed</span>
          <span className="stat-icon" aria-hidden="true">✓</span>
        </div>
        <h2>{done}</h2>
        <p>Tasks finished</p>
      </article>
      <article className="stat-card orange">
        <div className="stat-top">
          <span>Pending</span>
          <span className="stat-icon" aria-hidden="true">◷</span>
        </div>
        <h2>{pending}</h2>
        <p>Still to do</p>
      </article>
    </section>
  );
}

export default TaskStats;