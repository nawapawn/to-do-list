import { useEffect, useState } from "react";
import "./App.css";
import TodoInput from "./Component/TodoInput";
import TodoList from "./Component/TodoList";
import PersonalGuide from "./Component/PersonalGuide";

function App() {
  const [showGuide, setShowGuide] = useState(() => window.location.hash === "#guide");

  useEffect(() => {
    const handleHashChange = () => {
      setShowGuide(window.location.hash === "#guide");
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <svg
            className="brand-mark"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="url(#heart-gradient)"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heart-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--yellow-200)" />
                <stop offset="100%" stopColor="var(--yellow-300)" />
              </linearGradient>
            </defs>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 
             4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 
             14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 
             6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <h1 className="brand-title">to-do-list</h1>
        </div>

        <nav className="toolbar" aria-label="Main navigation">
          <a className="btn btn-ghost" href={showGuide ? "#tasks" : "#guide"}>
            {showGuide ? "My Tasks" : "Help"}
          </a>
        </nav>
      </header>

      <main className="content-grid">
        {showGuide && <PersonalGuide />}
        <section className="card" hidden={showGuide}>
          <div className="todo-header">
            <h2>My Tasks</h2>
          </div>
          <TodoInput />
          <TodoList />
        </section>
      </main>
    </div>
  );
}

export default App;
