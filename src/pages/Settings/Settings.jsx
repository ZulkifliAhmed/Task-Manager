
import { useRef, useState } from "react";
import {
  FaUser,
  FaSlidersH,
  FaRegEye,
  FaShieldAlt,
  FaCamera,
  FaSun,
  FaMoon,
  FaDesktop,
  FaCheckCircle,
  FaLock,
} from "react-icons/fa";
import "./Settings.css";

const settingsSections = [
  { id: "profile", label: "Profile", icon: <FaUser /> },
  { id: "preferences", label: "Preferences", icon: <FaSlidersH /> },
  { id: "appearance", label: "Appearance", icon: <FaRegEye /> },
  { id: "security", label: "Security", icon: <FaShieldAlt /> },
];

function Settings({ theme, setTheme }) {
  const [profile, setProfile] = useState({
    fullName: localStorage.getItem("profileName") || "Ahmed Hassan",
    email: localStorage.getItem("profileEmail") || "ahmed@example.com",
    username: localStorage.getItem("profileUsername") || "ahmed_hassan",
    phone: localStorage.getItem("profilePhone") || "",
  });

  const [saved, setSaved] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");

  const [preferences, setPreferences] = useState(() =>
    JSON.parse(
      localStorage.getItem("todoPreferences") ||
        '{"language":"English","weekStart":"Sunday","dateFormat":"DD/MM/YYYY"}',
    ),
  );

  const [passwordUpdated, setPasswordUpdated] = useState(
    localStorage.getItem("passwordUpdated") || "Never",
  );

  const [profilePhoto, setProfilePhoto] = useState(
    localStorage.getItem("profilePhoto") || "",
  );

  const photoInput = useRef(null);

  function handleProfileChange(event) {
    const { name, value } = event.target;

    setProfile((currentProfile) => ({
      ...currentProfile,
      [name]: value,
    }));

    setSaved(false);
  }

  function handleSaveProfile(event) {
    event.preventDefault();

    localStorage.setItem("profileName", profile.fullName);
    localStorage.setItem("profileEmail", profile.email);
    localStorage.setItem("profileUsername", profile.username);
    localStorage.setItem("profilePhone", profile.phone);

    setSaved(true);
  }

  function handleSectionClick(sectionId) {
    setActiveSection(sectionId);
  }

  function handlePreferenceChange(event) {
    const { name, value } = event.target;

    const nextPreferences = { ...preferences, [name]: value };

    setPreferences(nextPreferences);

    localStorage.setItem(
      "todoPreferences",
      JSON.stringify(nextPreferences),
    );
  }

  function handlePhotoChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      window.alert("Please choose an image file.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const image = reader.result;
      setProfilePhoto(image);
      localStorage.setItem("profilePhoto", image);
    };

    reader.readAsDataURL(file);
  }

  function handlePasswordChange() {
    const newPassword = window.prompt("Enter your new password:");

    if (!newPassword) return;

    if (newPassword.length < 6) {
      window.alert("Password must be at least 6 characters.");
      return;
    }

    const updatedAt = new Date().toLocaleDateString();

    localStorage.setItem("passwordUpdated", updatedAt);
    setPasswordUpdated(updatedAt);

    window.alert("Password updated successfully.");
  }

  return (
    <main className="settings-page">
      <section className="settings-intro">
        <p className="eyebrow">PERSONALIZE YOUR EXPERIENCE</p>

        <h1>
          Settings <span>⚙️</span>
        </h1>

        <p className="welcome-subtitle">
          Manage your account and customize your workspace.
        </p>
      </section>

      <div className="settings-layout">
        <aside className="settings-menu" aria-label="Settings sections">
          {settingsSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`settings-menu-link ${
                activeSection === section.id ? "active" : ""
              }`}
              onClick={() => handleSectionClick(section.id)}
            >
              <i>{section.icon}</i>
              {section.label}
            </a>
          ))}
        </aside>

        <div className="settings-content">
          <section className="settings-card" id="profile">
            <div className="settings-card-heading">
              <div>
                <h2>Profile Information</h2>
                <p>Update your personal details and profile picture.</p>
              </div>

              <span className="settings-heading-icon">
                <FaUser />
              </span>
            </div>

            <div className="profile-editor">
              <div className="large-avatar">
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Profile" />
                ) : (
                  <FaUser />
                )}

                <span className="avatar-edit">
                  <FaCamera />
                </span>
              </div>

              <div className="profile-editor-info">
                <strong>{profile.fullName || "Ahmed Hassan"}</strong>
                <span>Free Plan Member</span>

                <button
                  className="text-btn"
                  type="button"
                  onClick={() => photoInput.current?.click()}
                >
                  Change photo
                </button>

                <input
                  ref={photoInput}
                  className="profile-photo-input"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                />
              </div>
            </div>

            <form className="settings-form" onSubmit={handleSaveProfile}>
              <div className="form-field">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={profile.fullName}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={profile.username}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Add your phone number"
                  value={profile.phone}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="card-actions">
                <button className="save-btn" type="submit">
                  {saved ? "Changes Saved" : "Save Changes"}
                </button>
              </div>
            </form>
          </section>

          <section className="settings-card" id="preferences">
            <div className="settings-card-heading">
              <div>
                <h2>Preferences</h2>
                <p>Set up your workspace the way you like.</p>
              </div>

              <span className="settings-heading-icon">
                <FaSlidersH />
              </span>
            </div>

            <div className="settings-options">
              <div className="option-row">
                <div className="option-copy">
                  <strong>Language</strong>
                  <span>Choose your preferred language.</span>
                </div>

                <select
                  name="language"
                  aria-label="Language"
                  value={preferences.language}
                  onChange={handlePreferenceChange}
                >
                  <option>English</option>
                  <option>العربية</option>
                </select>
              </div>

              <div className="option-row">
                <div className="option-copy">
                  <strong>Week Starts On</strong>
                  <span>Choose the first day of your week.</span>
                </div>

                <select
                  name="weekStart"
                  aria-label="Week starts on"
                  value={preferences.weekStart}
                  onChange={handlePreferenceChange}
                >
                  <option>Sunday</option>
                  <option>Monday</option>
                  <option>Saturday</option>
                </select>
              </div>

              <div className="option-row">
                <div className="option-copy">
                  <strong>Date Format</strong>
                  <span>Choose how dates appear in your tasks.</span>
                </div>

                <select
                  name="dateFormat"
                  aria-label="Date format"
                  value={preferences.dateFormat}
                  onChange={handlePreferenceChange}
                >
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY/MM/DD</option>
                </select>
              </div>
            </div>
          </section>

          <section className="settings-card" id="appearance">
            <div className="settings-card-heading">
              <div>
                <h2>Appearance</h2>
                <p>Customize how your workspace looks.</p>
              </div>

              <span className="settings-heading-icon">
                <FaRegEye />
              </span>
            </div>

            <div className="appearance-choice">
              <button
                type="button"
                className={`theme-option ${theme === "light" ? "selected" : ""}`}
                onClick={() => setTheme("light")}
              >
                <span className="theme-preview light-preview">
                  <FaSun />
                </span>

                <span>
                  <strong>Light Mode</strong>
                  <small>Clean and bright</small>
                </span>

                {theme === "light" && (
                  <FaCheckCircle className="choice-check" />
                )}
              </button>

              <button
                type="button"
                className={`theme-option ${theme === "dark" ? "selected" : ""}`}
                onClick={() => setTheme("dark")}
              >
                <span className="theme-preview dark-preview">
                  <FaMoon />
                </span>

                <span>
                  <strong>Dark Mode</strong>
                  <small>Easy on the eyes</small>
                </span>

                {theme === "dark" && (
                  <FaCheckCircle className="choice-check" />
                )}
              </button>

              <button
                type="button"
                className={`theme-option ${theme === "system" ? "selected" : ""}`}
                onClick={() => setTheme("system")}
              >
                <span className="theme-preview system-preview">
                  <FaDesktop />
                </span>

                <span>
                  <strong>System</strong>
                  <small>Use device settings</small>
                </span>

                {theme === "system" && (
                  <FaCheckCircle className="choice-check" />
                )}
              </button>
            </div>
          </section>

          <section className="settings-card" id="security">
            <div className="settings-card-heading">
              <div>
                <h2>Security</h2>
                <p>Keep your account safe and secure.</p>
              </div>

              <span className="settings-heading-icon">
                <FaShieldAlt />
              </span>
            </div>

            <div className="security-row">
              <div className="security-icon">
                <FaLock />
              </div>

              <div className="option-copy">
                <strong>Password</strong>
                <span>Last updated: {passwordUpdated}</span>
              </div>

              <button
                className="outline-btn"
                type="button"
                onClick={handlePasswordChange}
              >
                Change Password
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Settings;
