"use client";

import { useTheme } from "../context/ThemeContext";

export default function Header({ count }) {
  const { toggleTheme } = useTheme();

  return (
    <div className="header">
      <h2>📒 Ghi chú cá nhân</h2>
      <div>
        <span className="badge">{count} ghi chú</span>
        <button onClick={toggleTheme}>🌙</button>
      </div>
    </div>
  );
}