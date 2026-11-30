import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Stats from "../../components/Stats/Stats";
import AddTask from "../../components/AddTask/AddTask";
import TaskList from "../../components/TaskList/TaskList";
import Progress from "../../components/Progress/Progress";
import "./Dashboard.css";

function Dashboard({ tasks, onAddTask, onUpdateTask, onDeleteTask, onToggleTask, filter, searchTerm }) {
  const navigate = useNavigate();

  const filteredTasks = useMemo(() => tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  ), [tasks, searchTerm]);

  function changeFilter(nextFilter) {
    const paths = { all: "/", today: "/today", important: "/important", completed: "/completed" };
    navigate(paths[nextFilter] || "/");
  }

  return (
    <main>
      <Stats tasks={tasks} />
      <AddTask onAddTask={onAddTask} />
      <section className="content-grid">
        <TaskList
          tasks={filteredTasks}
          filter={filter}
          onFilterChange={changeFilter}
          onToggleTask={onToggleTask}
          onUpdateTask={onUpdateTask}
          onDeleteTask={onDeleteTask}
        />
        <Progress tasks={tasks} />
      </section>
    </main>
  );
}

export default Dashboard;
