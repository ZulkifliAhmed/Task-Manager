import { FaMagnifyingGlass } from "react-icons/fa6";
import { FaRegSun, FaMoon, FaRegBell } from "react-icons/fa";
import "./Header.css";

function Header({ isDark, onToggleTheme, searchTerm, onSearchChange }) {
  return (
    <header className="topbar">
      <label className="search-box">
        <i><FaMagnifyingGlass /></i>
        <input
          type="search"
          placeholder="Search tasks..."
          aria-label="Search tasks"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <div className="topbar-actions">
        <button
          className="icon-btn"
          type="button"
          aria-label="Switch to light mode"
          onClick={onToggleTheme}
        >
          <FaRegSun />
        </button>
        <button
          className={`theme-switch ${isDark ? "dark" : ""}`}
          type="button"
          aria-label="Toggle theme"
          aria-pressed={isDark}
          onClick={onToggleTheme}
        >
          <span></span>
        </button>
        <button
          className="icon-btn moon-btn"
          type="button"
          aria-label="Switch to dark mode"
          onClick={onToggleTheme}
        >
          <FaMoon />
        </button>
      </div>
    </header>
  );
}

export default Header;
