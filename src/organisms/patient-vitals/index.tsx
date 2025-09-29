import React from "react";
import "./style.css";
import { VITALS } from "@/utils/constants";

export const PatientVitals = () => {
  return (
    <section className="patient-vitals">
      <section className="pv-header">
        <h3 className="title">Patient Vitals</h3>
        <input type="text" placeholder="Search..." />
      </section>
      <p className="patient-id">
        <section className="profile-circle">CP</section>
        <section className="patient-name">
          <h4>Cal Patient 1 </h4>
          <span>ID: patient_01</span>
        </section>
      </p>
      <section className="buttons">
        <button className="btn blue">View Details</button>
        <button className="btn blue">View Reports</button>
      </section>
      <section className="ai-summary">
        <h4 className="ai-summary-title">AI Summary</h4>
        <p>
          Patient’s vital signs and lab results are within normal limits,
          indicating good overall health.
        </p>
      </section>
      <section className="vitals-heading">
        <h4>Vitals Summary</h4>
        <h5>Updated on : 30-07-2025</h5>
      </section>
      <section className="vital-summary">
        {VITALS.map(({ icon, value, label }, index) => (
          <section key={index} className="vital-box">
            <section className="vital-icon">{icon}</section>
            <section className="vital-info">
              <p className="vital-label">{label}</p>
              <p className="vital-value">{value}</p>
            </section>
          </section>
        ))}
      </section>
      <section className="allergies">
        <h4>Patient Allergies</h4>
        <section className="tags">
          <span>Lidocaine</span>
          <span>Penicillin</span>
          <span>Peanuts</span>
        </section>
      </section>
    </section>
  );
};
