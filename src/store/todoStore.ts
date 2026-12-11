// src/store/todoStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface Todo {
  text: string;
  done: boolean;
}

interface TodoState {
  tasks: Todo[];
  addTask: (task: string) => void;
  deleteTask: (index: number) => void;
  toggleTask: (index: number) => void;
  updateTask: (index: number, text: string) => void;
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      tasks: [],
      addTask: (task) =>
        set((state) => ({
          tasks:
            task.trim() === ""
              ? state.tasks
              : [...state.tasks, { text: task.trim(), done: false }],
        })),
      deleteTask: (index) =>
        set((state) => ({
          tasks: state.tasks.filter((_, i) => i !== index),
        })),
      toggleTask: (index) =>
        set((state) => ({
          tasks: state.tasks.map((t, i) =>
            i === index ? { ...t, done: !t.done } : t
          ),
        })),
      updateTask: (index, text) =>
        set((state) => ({
          tasks: state.tasks.map((t, i) =>
            i === index && text.trim() ? { ...t, text: text.trim() } : t
          ),
        })),
    }),
    {
      name: "todo-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ tasks: state.tasks }),
    }
  )
);
