"use client";

import React, { useState } from "react";
import "./style.css";
import { items } from "@/utils/constants";

export const Sidebar = () => {
  const [active, setActive] = useState("Home");
  const [theme, setTheme] = useState("light");

  const borderItems = ["Home", "Lab Reports", "Terms"];

  return (
    <section className="sidebar">
      <section>
        <h3 className="logo-text">Patient Details</h3>
        <ul className="menu">
          {items.map((item) => (
            <li
              key={item}
              className={`menu-item 
                ${active === item ? "selected" : ""} 
                ${borderItems.includes(item) ? "with-border" : ""}`}
              onClick={() => setActive(item)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") setActive(item);
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h3 className="title">Appendectomy</h3>
        <p className="description">
          Surgical removal of the appendix, often due to infection. A common
          emergency procedure to prevent rupture.
        </p>

        <button className="button">View Details</button>
      </section>
      <section className="theme-pill">
        <button
          className={`pill-btn ${theme === "light" ? "active" : ""}`}
          onClick={() => setTheme("light")}
        >
          🌞 Light
        </button>
        <button
          className={`pill-btn ${theme === "dark" ? "active" : ""}`}
          onClick={() => setTheme("dark")}
        >
          🌙 Dark
        </button>
      </section>
    </section>
  );
};
