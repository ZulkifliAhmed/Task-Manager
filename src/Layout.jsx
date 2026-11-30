
import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import Dashboard from "./pages/Dashboard/Dashboard";
import Settings from "./pages/Settings/Settings";
import About from "./pages/About/About";

const initialTasks = [
  {
    id: 1,
    title: "Finish NexaHR Dashboard",
    dueDate: "Today",
    important: true,
    completed: false,
  },
  {
    id: 2,
    title: "Read React Documentation",
    dueDate: "Today",
    important: false,
    completed: true,
  },
  {
    id: 3,
    title: "Build To-Do App Project",
    dueDate: "Today",
    important: true,
    completed: false,
  },
  {
    id: 4,
    title: "Prepare for Job Interview",
    dueDate: "Tomorrow",
    important: false,
    completed: false,
  },
  {
    id: 5,
    title: "Exercise for 30 Minutes",
    dueDate: "Today",
    important: false,
    completed: false,
  },
  {
    id: 6,
    title: "Learn TypeScript Basics",
    dueDate: "Today",
    important: false,
    completed: true,
  },
];

function Layout() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("todoTasks");
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });

  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    // Ask the browser: Is the device set to Dark Mode?
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const updateTheme = () => {
      const darkMode =
        theme === "dark" || (theme === "system" && mediaQuery.matches);

      setIsDark(darkMode);
      document.body.classList.toggle("dark-theme", darkMode);
    };

    updateTheme();

    localStorage.setItem("theme", theme);

    // If the user selects "System," monitor changes to the device's state.
    if (theme === "system") {
      mediaQuery.addEventListener("change", updateTheme);

      return () => mediaQuery.removeEventListener("change", updateTheme);
    }
  }, [theme]);

  const taskCounts = useMemo(
    () => ({
      all: tasks.length,
      today: tasks.filter(
        (task) => task.dueDate === "Today" && !task.completed
      ).length,
      important: tasks.filter(
        (task) => task.important && !task.completed
      ).length,
      completed: tasks.filter((task) => task.completed).length,
    }),
    [tasks]
  );

  function addTask(task) {
    setTasks((currentTasks) => [
      { ...task, id: Date.now() },
      ...currentTasks,
    ]);
  }

  function updateTask(taskId, updates) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, ...updates } : task
      )
    );
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Shared props for all Dashboard routes
  const dashboardProps = {
    tasks,
    onAddTask: addTask,
    onUpdateTask: updateTask,
    onDeleteTask: deleteTask,
    onToggleTask: toggleTask,
    searchTerm,
  };

  return (
    <div className="app-layout">
      <Sidebar taskCounts={taskCounts} />

      <div className="content">
        <Header
          isDark={isDark}
          onToggleTheme={() => setTheme(isDark ? "light" : "dark")}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <Routes>
          <Route
            path="/"
            element={<Dashboard {...dashboardProps} filter="all" />}
          />

          <Route
            path="/today"
            element={<Dashboard {...dashboardProps} filter="today" />}
          />

          <Route
            path="/important"
            element={<Dashboard {...dashboardProps} filter="important" />}
          />

          <Route
            path="/completed"
            element={<Dashboard {...dashboardProps} filter="completed" />}
          />

          <Route
            path="/settings"
            element={<Settings theme={theme} setTheme={setTheme} />}
          />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default Layout;
