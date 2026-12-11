import { useState } from "react";
import { useTodoStore } from "../store/todoStore";

function EditField({ value, onSave, onCancel }: { value: string; onSave: (text: string) => void; onCancel: () => void }) {
  const [text, setText] = useState(value);

  return (
    <input
      className="input"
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

function TodoList() {
  const { tasks, deleteTask, toggleTask, updateTask } = useTodoStore();
  const [editing, setEditing] = useState<number | null>(null);

  return (
    <ul className="todo-list">
      {/* {tasks.length === 0 && (
        <li className="todo-item">
          <span className="todo-text" style={{ color: "var(--muted)" }}>
            No tools yet. Add your first one!
          </span>
        </li>
      )} */}
      {tasks.map((t, index) => (
        <li key={index} className="todo-item">
          {/* Checkbox */}
          <input
            className="checkbox"
            type="checkbox"
            checked={t.done}
            onChange={() => toggleTask(index)}
            aria-label={t.done ? "Mark as not done" : "Mark as done"}
          />

          {/* แสดงข้อความหรือ input สำหรับแก้ไข */}
          {editing === index ? (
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

          {/* ปุ่มแก้ไข / ลบ */}
          <div className="menu">
            {/* ปุ่มแก้ไข filled pen */}
            <button
              className="icon-btn edit"
              aria-label="Edit"
              onClick={() => setEditing(index)}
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

            {/* ปุ่มลบ filled trash */}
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
  );
}

export default TodoList;
