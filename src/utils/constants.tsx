import {
  FiActivity,
  FiTrendingUp,
  FiHeart,
  FiDroplet,
  FiThermometer,
  FiCloud,
} from "react-icons/fi";

export const STATS_ARRAY = [
  {
    title: "Total Patients",
    count: "1,863",
    content: "Compared to last month: +158",
    icon: "👥",
    color: "teal",
  },
  {
    title: "Today Patients",
    count: "184",
    content: "Compared to last month: +63",
    icon: "🧑‍⚕️",
    color: "blue",
  },
  {
    title: "Today Appointments",
    count: "250",
    content: "Compared to last month: +18",
    icon: "📅",
    color: "orange",
  },
];

export const APPOINTMENTS = [
  {
    time: "09:00 AM",
    title: "General Checkup",
    patient: "John Doe",
    type: "Checkup",
    color: "#3b82f6",
  },
  {
    time: "10:30 AM",
    title: "Asthma Consultation",
    patient: "Sarah Lee",
    type: "Consultation",
    color: "#10b981",
  },
  {
    time: "01:00 PM",
    title: "Follow-up Visit",
    patient: "Michael Chen",
    type: "Follow-up",
    color: "#f59e0b",
  },
];

export const VITALS = [
  { label: "Weight", value: "72 kg", icon: <FiTrendingUp /> },
  { label: "Height", value: '57" inch', icon: <FiActivity /> },
  { label: "Heart Rate", value: "82 bpm", icon: <FiHeart /> },
  { label: "Glucose Level", value: "99 mg/dL", icon: <FiDroplet /> },
  { label: "Body Temp.", value: "99.5°F", icon: <FiThermometer /> },
  { label: "Oxygen Level", value: "95% SpO2", icon: <FiCloud /> },
];

export const reportsData = [
  {
    id: 1,
    title: "Checkup Report",
    type: "Doctor Report",
    date: "28 Jul 25",
  },
  {
    id: 2,
    title: "X-Ray Scan Report",
    type: "Lab Report",
    date: "28 Jul 25",
  },
];

export const items = [
  "Home",
  "Appointments",
  "Patients",
  "My Calendar",
  "Lab Reports",
  "Settings",
  "Security & Privacy",
  "Support",
  "Terms",
];
