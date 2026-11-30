import { FaListCheck } from "react-icons/fa6";
import { FaCalendarAlt, FaRegStar, FaStar, FaPen, FaRegTrashAlt, FaRegCalendarCheck } from "react-icons/fa";
import EditTaskModal from "../EditTaskModal/EditTaskModal";
import { useState } from "react";
import "./TaskList.css";

const filters = ["All", "Today", "Important", "Completed"];

function TaskList({ tasks, filter, onFilterChange, onToggleTask, onUpdateTask, onDeleteTask }) {
  const [editingTask, setEditingTask] = useState(null);

  const visibleTasks = tasks.filter((task) => {
    if (filter === "today") return task.dueDate === "Today" && !task.completed;
    if (filter === "important") return task.important && !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="tasks-card">
      <div className="tasks-header">
        <div className="tasks-title">
          <i><FaListCheck /></i>
          <h2>My Tasks <span>({visibleTasks.length})</span></h2>
        </div>
        <div className="task-filters" aria-label="Task filters">
          {filters.map((item) => (
            <button key={item} type="button" className={`filter-btn ${filter === item.toLowerCase() ? "active" : ""}`} onClick={() => onFilterChange(item.toLowerCase())}>
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="task-list">
        {visibleTasks.length === 0 ? (
          <p className="empty-tasks">No tasks here yet. Add a task to get started.</p>
        ) : visibleTasks.map((task) => (
          <article className={`task-row ${task.completed ? "completed" : ""}`} key={task.id}>
            <label className="task-check">
              <input type="checkbox" checked={task.completed} onChange={() => onToggleTask(task.id)} aria-label={`Complete ${task.title}`} />
              <span></span>
            </label>
            <p className="task-name">{task.title}</p>
            <span className={`task-date ${task.completed ? "date-completed" : task.dueDate === "Tomorrow" ? "date-tomorrow" : "date-today"}`}>
              {task.completed ? "Completed" : <><i>{task.dueDate === "Tomorrow" ? <FaRegCalendarCheck /> : <FaCalendarAlt />}</i>{task.dueDate}</>}
            </span>
            <button type="button" className={`task-action favorite ${task.important ? "is-important" : ""}`} onClick={() => onUpdateTask(task.id, { important: !task.important })} aria-label={task.important ? "Remove from important" : "Mark important"}>
              {task.important ? <FaStar /> : <FaRegStar />}
            </button>
            <button type="button" className="task-action" onClick={() => setEditingTask(task)} aria-label="Edit task"><FaPen /></button>
            <button type="button" className="task-action delete" onClick={() => onDeleteTask(task.id)} aria-label="Delete task"><FaRegTrashAlt /></button>
          </article>
        ))}
      </div>
      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={onUpdateTask}
        />
      )}
    </div>
  );
}

export default TaskList;
