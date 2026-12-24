import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Sidebar.css";

const links = [
  { to: "/", label: "Library", icon: "◫" },
  { to: "/player", label: "Player", icon: "▶" },
  { to: "/trending", label: "Trending", icon: "◎" },
  { to: "/favorites", label: "Favorites", icon: "♡" },
  { to: "/settings", label: "Settings", icon: "⚙" },
];

const Sidebar = ({ onLogout }) => {
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  const isActiveLink =
    location.pathname === "/" ? "/" : location.pathname.replace(/\/$/, "");

  useEffect(() => {
    document.documentElement.classList.toggle("dark-theme", isDark);
  }, [isDark]);

  return (
    <aside className="sidebar-container">
      <NavLink to="/" className="brand" aria-label="Fluttr home">
        <span className="brand-mark">F</span>
        <span className="brand-name">fluttr</span>
      </NavLink>

      <span className="sidebar-search">
        <button type="button" className="search-button" aria-label="Search">
          <span className="button-copy">Find</span>
          <span className="button-music" aria-label="music">
            <span className="music-note" aria-hidden="true">
              ♪
            </span>
            <span className="music-dot" aria-hidden="true" />
          </span>
        </button>
      </span>

      <nav className="sidebar-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={`nav-item ${isActiveLink === link.to ? "active" : ""}`}
          >
            <span className="nav-icon" aria-hidden="true">
              {link.icon}
            </span>
            <span className="nav-label">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-actions">
        <button
          type="button"
          className="theme-toggle nav-item"
          aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
          aria-pressed={isDark}
          onClick={() => setIsDark((current) => !current)}
        >
          <span className="nav-icon" aria-hidden="true">
            {isDark ? "☀" : "◐"}
          </span>
          <span className="nav-label">{isDark ? "Light" : "Theme"}</span>
        </button>

        <nav className="logout-nav" aria-label="Account actions">
          <button type="button" className="nav-item" onClick={onLogout}>
            <span className="nav-icon" aria-hidden="true">
              ⎋
            </span>
            <span className="nav-label">Logout</span>
          </button>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
