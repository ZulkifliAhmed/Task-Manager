import { useEffect, useState } from "react";
import { FaCalendarAlt, FaExclamation, FaTimes, FaSave } from "react-icons/fa";
import "./EditTaskModal.css";

function EditTaskModal({ task, onClose, onSave }) {
  const [title, setTitle] = useState(task.title);
  const [dueDate, setDueDate] = useState(
    task.dueDate === "Today" || task.dueDate === "Tomorrow"
      ? task.dueDate
      : "Choose date",
  );
  const [customDate, setCustomDate] = useState(
    task.dueDate === "Today" || task.dueDate === "Tomorrow" ? "" : task.dueDate,
  );
  const [important, setImportant] = useState(task.important);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;

    onSave(task.id, {
      title: title.trim(),
      dueDate: dueDate === "Choose date" ? customDate : dueDate,
      important,
    });
    onClose();
  }

  return (
    <div
      className="edit-modal-overlay"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className="edit-task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-modal-title"
      >
        <div className="edit-modal-header">
          <div>
            <span className="edit-modal-eyebrow">TASK DETAILS</span>
            <h2 id="edit-modal-title">Edit Task</h2>
            <p>Make changes to your task details below.</p>
          </div>
          <button
            type="button"
            className="edit-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FaTimes />
          </button>
        </div>

        <form className="edit-modal-form" onSubmit={handleSubmit}>
          <label className="edit-modal-field">
            <span>Task Name</span>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter task name"
              autoFocus
              required
            />
          </label>

          <label className="edit-modal-field">
            <span>Due Date</span>
            <div className="edit-modal-date-wrap">
              <i>
                <FaCalendarAlt />
              </i>
              <select
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
              >
                <option>Today</option>
                <option>Tomorrow</option>
                <option>Choose date</option>
              </select>
            </div>
          </label>

          {dueDate === "Choose date" && (
            <label className="edit-modal-field">
              <span>Choose a date</span>
              <input
                type="date"
                value={customDate}
                onChange={(event) => setCustomDate(event.target.value)}
                required
              />
            </label>
          )}

          <button
            type="button"
            className={`edit-modal-important ${important ? "selected" : ""}`}
            onClick={() => setImportant((value) => !value)}
            aria-pressed={important}
          >
            <FaExclamation />
            {important ? "Marked as Important" : "Mark as Important"}
          </button>

          <div className="edit-modal-actions">
            <button
              type="button"
              className="edit-modal-cancel"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="edit-modal-save">
              <FaSave /> Save Changes
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default EditTaskModal;
