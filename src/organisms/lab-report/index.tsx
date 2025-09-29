import React from "react";
import "./style.css";
import { FiFileText, FiDownload, FiEye } from "react-icons/fi";
import { reportsData } from "@/utils/constants";

export const LabReports = () => {
  return (
    <section className="lab-reports">
      <section className="lab-header">
        <section>
          <h3>Lab Reports</h3>
          <p>Cal Patient 1 | 52 Age | Male</p>
        </section>
        <span className="date">28 Jul 25</span>
      </section>
      <section className="reports-list">
        {reportsData.map(({ id, title, type }) => (
          <section key={id} className="report-card">
            <section className="report-icon">
              <FiFileText />
            </section>
            <section className="report-info">
              <h4>{title}</h4>
              <p>{type}</p>
              <section className="report-actions">
                <button className="btn light">
                  <FiEye /> View
                </button>
                <button className="btn dark">
                  <FiDownload /> Download
                </button>
              </section>
            </section>
          </section>
        ))}
      </section>
    </section>
  );
};

export default LabReports;
