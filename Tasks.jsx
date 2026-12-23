import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import "./Tasks.css";

const pages = {
  personal: "Personal tasks",
  university: "University goals",
  office: "Office goals",
};

// gives a date as YYYY-MM-DD, in your local time
function dateAfter(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString("en-CA");
}

export default function Tasks() {
  const { type } = useParams();
  // "key" gives each page its own fresh list
  return <TaskList key={type} type={type} />;
}

function TaskList({ type }) {
  const storageKey = type + "Tasks";

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });
  const [text, setText] = useState("");
  const [deadline, setDeadline] = useState("");
  const [level, setLevel] = useState("easy");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  }, [tasks, storageKey]);

  function handleAdd(e) {
    e.preventDefault();
    if (text.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: text.trim(), done: false, deadline, level },
    ]);
    setText("");
    setDeadline("");
    setLevel("easy");
  }

  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function handleToggle(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  // percentage of finished tasks in a list
  function percent(list) {
    if (list.length === 0) return 0;
    const finished = list.filter((task) => task.done).length;
    return Math.round((finished / list.length) * 100);
  }

  const doneCount = tasks.filter((task) => task.done).length;

  return (
    <main className="tasks-page">
      <Link to="/" className="back-link">← Back to dashboard</Link>
      <h1>{pages[type]}</h1>
      <p className="subtitle">{tasks.length - doneCount} remaining</p>

      <section className="progress-card">
        <div className="progress-top">
          <div className="p-ring" style={{ "--percent": percent(tasks) }}>
            <span>{percent(tasks)}%</span>
          </div>
          <p>{doneCount} of {tasks.length} done</p>
        </div>

        {["easy", "medium", "hard"].map((name) => {
          const value = percent(tasks.filter((task) => (task.level || "easy") === name));
          return (
            <div key={name}>
              <div className="p-row"><span>{name}</span><span>{value}%</span></div>
              <div className="p-bar"><div style={{ "--value": value }}></div></div>
            </div>
          );
        })}
      </section>

      <form className="add-task" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="button" onClick={() => setDeadline(dateAfter(0))}>Today</button>
        <button type="button" onClick={() => setDeadline(dateAfter(1))}>Tomorrow</button>
        <input
          type="date"
          aria-label="Deadline"
          min={dateAfter(0)}
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => handleToggle(task.id)}
            />
            <span>{task.text}</span>
            <em className={"badge " + (task.level || "easy")}>{task.level || "easy"}</em>
            {task.deadline && <small>due {task.deadline}</small>}
            <button type="button" className="delete" onClick={() => handleDelete(task.id)}>✕</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
