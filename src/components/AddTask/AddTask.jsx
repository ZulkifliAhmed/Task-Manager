import { useState } from "react";
import { FaPlus, FaCalendarAlt, FaPaperPlane } from "react-icons/fa";
import { FaExclamation } from "react-icons/fa6";
import "./AddTask.css";

function AddTask({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("Today");
  const [customDate, setCustomDate] = useState("");
  const [important, setImportant] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      dueDate: dueDate === "Choose date" ? customDate : dueDate,
      important,
      completed: false,
    });
    setTitle("");
    setDueDate("Today");
    setCustomDate("");
    setImportant(false);
  }

  return (
    <section className="add-task-card">
      <div className="section-heading">
        <span className="heading-icon">
          <FaPlus />
        </span>
        <h2>Add New Task</h2>
      </div>
      <form className="add-task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="What do you want to do?"
          aria-label="Task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
        <label className="select-wrap">
          <i>
            <FaCalendarAlt />
          </i>
          <select
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            aria-label="Task date"
          >
            <option>Today</option>
            <option>Tomorrow</option>
            <option>Choose date</option>
          </select>
        </label>
        {dueDate === "Choose date" && (
          <input
            type="date"
            value={customDate}
            onChange={(event) => setCustomDate(event.target.value)}
            aria-label="Choose task date"
            required
          />
        )}
        <button
          type="button"
          className={`importance-btn ${important ? "selected" : ""}`}
          onClick={() => setImportant((value) => !value)}
          aria-pressed={important}
        >
          <i>
            <FaExclamation />
          </i>
          {important ? "Important" : "Mark Important"}
        </button>
        <button type="submit" className="add-btn">
          <i>
            <FaPaperPlane />
          </i>
          Add Task
        </button>
      </form>
    </section>
  );
}

export default AddTask;
