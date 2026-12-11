import { useState } from "react";
import { useTodoStore } from "../store/todoStore";

function EditField({ value, onSave, onCancel }: { value: string; onSave: (text: string) => void; onCancel: () => void }) {
  const [text, setText] = useState(value);

  return (
    <input
      className="input"
      aria-label="Edit task"
      value={text}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onSave(text);
        if (e.key === "Escape") onCancel();
      }}
      onBlur={() => onSave(text)}
      autoFocus
    />
  );
}

const filters = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
] as const;

type Filter = (typeof filters)[number]["value"];

function TodoList() {
  const { tasks, deleteTask, toggleTask, updateTask } = useTodoStore();
  const [editing, setEditing] = useState<(typeof tasks)[number] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const completed = tasks.filter((task) => task.done).length;
  const search = query.trim().toLowerCase();
  const visibleTasks = tasks.map((task, index) => ({ task, index })).filter(({ task }) => {
    const matchesStatus = filter === "all" || task.done === (filter === "completed");
    return matchesStatus && task.text.toLowerCase().includes(search);
  });

  return (
    <>
      <div className="task-progress">
        <label htmlFor="task-progress">{completed} of {tasks.length} completed</label>
        <progress id="task-progress" value={completed} max={tasks.length || 1} />
      </div>

      <div className="task-controls">
        <div className="task-filters" role="group" aria-label="Filter by status">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              className="filter-btn"
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          className="input task-search"
          type="search"
          aria-label="Search tasks"
          placeholder="Search tasks…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {visibleTasks.length === 0 && (
        <p className="task-empty" role="status">
          {tasks.length === 0
            ? "No tasks yet. Add your first task above."
            : "No tasks match your search or filter."}
        </p>
      )}

      <ul className="todo-list">
        {visibleTasks.map(({ task: t, index }) => (
          <li key={index} className="todo-item">
            <input
              className="checkbox"
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTask(index)}
              aria-label={t.done ? "Mark as not done" : "Mark as done"}
            />
            {editing === t ? (
              <EditField
                value={t.text}
                onSave={(text) => {
                  updateTask(index, text);
                  setEditing(null);
                }}
                onCancel={() => setEditing(null)}
              />
            ) : (
              <span className={`todo-text ${t.done ? "done" : ""}`}>{t.text}</span>
            )}
            <div className="menu">
              <button
                className="icon-btn edit"
                aria-label="Edit"
                onClick={() => setEditing(t)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#2b2b2b"
                  className="w-6 h-6"
                >
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                </svg>
              </button>
              <button
                className="icon-btn delete"
                aria-label="Delete"
                onClick={() => deleteTask(index)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="6" y1="18" x2="18" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>

            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoList;
