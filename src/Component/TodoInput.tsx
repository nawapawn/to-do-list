// src/components/TodoInput.tsx
import { useState } from "react";
import { useTodoStore } from "../store/todoStore";

function TodoInput() {
  const [task, setTask] = useState("");
  const addTask = useTodoStore((state) => state.addTask);

  const handleAdd = () => {
    if (task.trim() === "") return;
    addTask(task);
    setTask("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="todo-input-wrapper">
      <div className="input-row">
        <input
          className="input"
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a task..."
          aria-label="Add a task"
        />
        <button
          className="btn btn-primary"
          onClick={handleAdd}
          aria-label="Add item"
          disabled={task.trim() === ""}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>
    </div>
  );
}

export default TodoInput;
