import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../theme-context";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  const toggleMode = () => {
    toggleTheme();
  };

  return (
    <nav className="navbar">
      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/blog">Blog</Link>
      </div>
      <div style={{ cursor: "pointer" }}>
        {isDarkMode ? (
          <MdDarkMode size="26" onClick={toggleMode} />
        ) : (
          <MdLightMode size="26" onClick={toggleMode} />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
