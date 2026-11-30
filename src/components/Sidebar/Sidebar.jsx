import { Link, NavLink } from "react-router-dom";
import { FaCheckSquare, FaBorderAll, FaCalendarAlt, FaStar, FaCheckCircle, FaRegQuestionCircle, FaRocket, FaArrowRight,
 FaUser
 } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { FaRightFromBracket} from "react-icons/fa6";
import "./Sidebar.css";

function Sidebar({ taskCounts }) {
  return (
    <aside className="sidebar">
      <Link to="/" className="brand">
        <span className="brand-icon">
          <FaCheckSquare />
        </span>
        <span className="brand-text">
          <strong>To-Do</strong>
          <small>Get Things Done</small>
        </span>
      </Link>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <NavLink to="/" end className="nav-link">
          <i><FaBorderAll/></i>
          <span>All Tasks</span>
          <span className="nav-count">{taskCounts.all}</span>
        </NavLink>

        <NavLink to="/today" className="nav-link">
          <i><FaCalendarAlt /></i>
          <span>Today</span>
          <span className="nav-count">{taskCounts.today}</span>
        </NavLink>

        <NavLink to="/important" className="nav-link">
          <i><FaStar /></i>
          <span>Important</span>
          <span className="nav-count">{taskCounts.important}</span>
        </NavLink>

        <NavLink to="/completed" className="nav-link">
          <i><FaCheckCircle /></i>
          <span>Completed</span>
          <span className="nav-count">{taskCounts.completed}</span>
        </NavLink>

        <div className="nav-divider"></div>

        <NavLink to="/settings" className="nav-link">
          <i><FaGear /></i>
          <span>Settings</span>
        </NavLink>

        <NavLink to="/about" className="nav-link">
          <i><FaRegQuestionCircle /></i>
          <span>About</span>
        </NavLink>
      </nav>

      <div className="sidebar-promo">
        <div className="rocket-icon">
          <i><FaRocket /></i>
        </div>
        <h3>Be Productive!</h3>
        <p>Small steps make<br/>a big difference.</p>
        <Link to="#" className="promo-link">Let's Go <i><FaArrowRight /></i></Link>
      </div>
      
      <div className="profile">
        <div className="profile-avatar">
          <i><FaUser /></i>
        </div>
        <div className="profile-info">
          <strong>Ahmed Hassan</strong>
          <small><span className="online-dot"></span> Free Plan</small>
        </div>
        <button className="logout-btn" aria-label="Log out">
          <i><FaRightFromBracket /></i>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
