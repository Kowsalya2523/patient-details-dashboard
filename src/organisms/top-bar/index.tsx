import React from "react";
import { FaHeadphones, FaBell } from "react-icons/fa";
import "./style.css";

export const Topbar = () => {
  return (
    <div className="top-bar">
      <div className="search-box">
        <input type="text" placeholder="Search here..." />
      </div>
      <div className="actions">
        <input type="date" className="calendar-input" />
        <FaHeadphones className="icon" />
        <FaBell className="icon" />
        <div className="profile">
          <span>Admin</span>
        </div>
      </div>
    </div>
  );
};
