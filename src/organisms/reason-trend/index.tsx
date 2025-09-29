"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
  Chart,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

const initialData: ChartData<"line"> = {
  labels: MONTHS,
  datasets: [
    {
      label: "Fever",
      data: [1800,2300,3100,4400,3800,3400,3000,3600,3875,3300,3700,3900],
      borderColor: "#2563EB",
      backgroundColor: "rgba(37,99,235,0.15)",
      fill: true,
      tension: 0.35,
      pointRadius: 4,
      pointBackgroundColor: "#fff",
      pointBorderWidth: 2,
      pointBorderColor: "#2563EB",
    },
    {
      label: "Cold",
      data: [1500,1900,2700,3800,4200,4100,3700,2800,2500,2900,3100,3300],
      borderColor: "#10B981",
      backgroundColor: "rgba(16,185,129,0.12)",
      fill: true,
      tension: 0.35,
      pointRadius: 4,
      pointBackgroundColor: "#fff",
      pointBorderWidth: 2,
      pointBorderColor: "#10B981",
    },
    {
      label: "Asthma",
      data: [900,1200,1600,2100,1800,1400,1200,1000,1100,1200,1500,1700],
      borderColor: "#8B5CF6",
      backgroundColor: "rgba(139,92,246,0.10)",
      fill: true,
      tension: 0.35,
      pointRadius: 4,
      pointBackgroundColor: "#fff",
      pointBorderWidth: 2,
      pointBorderColor: "#8B5CF6",
    },
  ],
};

export const ReasonTrend = () => {
  const chartRef = useRef<Chart<"line"> | null>(null);
  const [data, setData] = useState<ChartData<"line">>(initialData);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    const ctx = chart.ctx as CanvasRenderingContext2D;
    const height = chart.height || 300;

    const gradBlue = ctx.createLinearGradient(0, 0, 0, height);
    gradBlue.addColorStop(0, "rgba(37,99,235,0.30)");
    gradBlue.addColorStop(1, "rgba(37,99,235,0.04)");

    const gradGreen = ctx.createLinearGradient(0, 0, 0, height);
    gradGreen.addColorStop(0, "rgba(16,185,129,0.28)");
    gradGreen.addColorStop(1, "rgba(16,185,129,0.03)");

    const gradPurple = ctx.createLinearGradient(0, 0, 0, height);
    gradPurple.addColorStop(0, "rgba(139,92,246,0.22)");
    gradPurple.addColorStop(1, "rgba(139,92,246,0.02)");

    setData((prev) => ({
      ...prev,
      datasets: prev.datasets.map((ds) => {
        if (ds.label === "Fever") return { ...ds, backgroundColor: gradBlue, borderColor: "#2563EB" };
        if (ds.label === "Cold") return { ...ds, backgroundColor: gradGreen, borderColor: "#10B981" };
        if (ds.label === "Asthma") return { ...ds, backgroundColor: gradPurple, borderColor: "#8B5CF6" };
        return ds;
      }),
    }));
  }, []);

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        align: "end",
        labels: { usePointStyle: true, pointStyle: "circle", padding: 12 },
      },
      tooltip: {
        enabled: true,
        backgroundColor: "#111",
        titleColor: "#fff",
        bodyColor: "#fff",
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${Number(ctx.parsed.y).toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#6b7280" },
      },
      y: {
        min: 0,
        max: 5000,
        ticks: {
          stepSize: 1000,
          callback: (v) => `${Number(v).toLocaleString()}`,
          color: "#6b7280",
        },
        grid: {
          color: (ctx) => ctx.tick.value === 0 ? "transparent" : "rgba(99,102,118,0.06)",
          borderDash: [6, 6],
          drawTicks: true,
        },
      },
    },
    elements: {
      line: { borderWidth: 2.5 },
      point: { hoverRadius: 6 },
    },
  };

  return (
    <section className="reason-trend">
      <h3>Reason Trend</h3>
      <section style={{ height: "350px", width: "100%" }}>
        <Line ref={chartRef} data={data} options={options} />
      </section>
    </section>
  );
};
