import { FaCheck, FaRegClock, FaStar, FaClipboardList } from "react-icons/fa";
import { FaSquareCheck } from "react-icons/fa6";
import { FcClock } from "react-icons/fc";
import "./Stats.css";

function Stats({ tasks }) {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const important = tasks.filter((task) => task.important && !task.completed).length;

  return (
    <section className="welcome-section">
      <div className="welcome-copy">
        <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
        <h1>Welcome back, Ahmed! <span>👋</span></h1>
        <p className="welcome-subtitle">Organize your tasks and make today count.</p>
        <div className="stats-grid">
          <article className="stat-card stat-blue"><span className="stat-icon"><FaSquareCheck /></span><div><strong>{tasks.length}</strong><small>Total Tasks</small></div></article>
          <article className="stat-card stat-green"><span className="stat-icon"><FaCheck /></span><div><strong>{completed}</strong><small>Completed</small></div></article>
          <article className="stat-card stat-orange"><span className="stat-icon"><FaRegClock /></span><div><strong>{pending}</strong><small>Pending</small></div></article>
          <article className="stat-card stat-purple"><span className="stat-icon"><FaStar /></span><div><strong>{important}</strong><small>Important</small></div></article>
        </div>
      </div>
      <div className="welcome-art" aria-hidden="true">
        <div className="art-circle"></div><i className="clipboard-art"><FaClipboardList /></i><i className="clock-art"><FcClock /></i>
        <i className="fa-solid fa-check art-check check-one"><FaCheck /></i><i className="fa-solid fa-check art-check check-two"><FaCheck /></i><i className="fa-solid fa-check art-check check-three"><FaCheck /></i>
        <span className="art-spark spark-one">✦</span><span className="art-spark spark-two">✦</span>
      </div>
    </section>
  );
}

export default Stats;
