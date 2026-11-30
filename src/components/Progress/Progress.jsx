import { FaTrophy, FaHeart } from "react-icons/fa";
import "./Progress.css";

function Progress({ tasks }) {
  const completed = tasks.filter((task) => task.completed).length;
  const percentage = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <aside className="progress-card">
      <div className="progress-heading"><i><FaTrophy /></i><h2>Your Progress</h2></div>
      <div className="progress-ring" style={{ background: `conic-gradient(var(--primary) 0 ${percentage}%, var(--progress-ring-track) ${percentage}% 100%)` }}>
        <div className="progress-ring-inner"><strong>{percentage}%</strong><span>Completed</span></div>
      </div>
      <p className="progress-message">{percentage === 100 && tasks.length ? <>“Amazing!<br />All tasks completed!”</> : <>“Keep going!<br />You're doing great!”</>}</p>
      <i className="progress-heart"><FaHeart /></i><div className="progress-wave"></div>
    </aside>
  );
}

export default Progress;
