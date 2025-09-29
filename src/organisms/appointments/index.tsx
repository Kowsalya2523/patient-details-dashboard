"use client";

import React, { useState, useEffect, useRef } from "react";
import "./style.css";
import { APPOINTMENTS } from "@/utils/constants";

export const Appointments = () => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today.getDate());
  const daysInMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  ).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const activeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({
        inline: "center",
        behavior: "smooth",
      });
    }
  }, []);

  return (
    <section className="appointments-card">
      <section className="calendar-header">
        <h3 className="section-title">Appointments</h3>
        <p className="month">
          {today.toLocaleString("default", { month: "long" })}
          {today.getFullYear()}
        </p>
      </section>

      <section className="calendar-days">
        {days.slice(0, 14).map((day) => (
          <section
            key={day}
            ref={day === selectedDate ? activeRef : null}
            className={`day ${day === selectedDate ? "active" : ""}`}
            onClick={() => setSelectedDate(day)}
          >
            <span className="date">{day}</span>
            <span className="weekday">
              {new Date(
                today.getFullYear(),
                today.getMonth(),
                day
              ).toLocaleString("en-US", {
                weekday: "short",
              })}
            </span>
          </section>
        ))}
      </section>

      <section className="appointments-list">
        <h4 className="sub-title">Today’s Appointments</h4>
        {APPOINTMENTS.slice(0, 2).map(
          ({ color, title, time, patient, type }, idx) => (
            <section
              className="appointment"
              key={idx}
              style={{ borderLeft: `4px solid ${color}` }}
            >
              <section className="time">{time}</section>
              <section className="details">
                <h5>{title}</h5>
                <p className="patient">{patient}</p>
                <span className="tag" style={{ backgroundColor: color }}>
                  {type}
                </span>
              </section>
            </section>
          )
        )}
      </section>
    </section>
  );
};
