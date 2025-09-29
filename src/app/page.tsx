import { Appointments, LabReports, PatientVitals, ReasonTrend, Sidebar, Topbar } from "@/organisms";
import { STATS_ARRAY } from "@/utils/constants";
import "./style.css";

const Home = () => {
  return (
    <section className="dashboard">
      <Sidebar />
      <section className="content-wrapper">
        <Topbar />
        <section className="content-body">
          <section className="main-content">
            <section className="stats-container">
              {STATS_ARRAY.map(({ title, count, content, icon, color }, index) => (
                <section key={index} className={`stat-card ${color}`}>
                  <section className="details">
                    <h4>{title}</h4>
                    <p className="count">{count}</p>
                    <p className="content">{content}</p>
                  </section>
                  <section className="icon">{icon}</section>
                </section>
              ))}
            </section>
            <ReasonTrend />
            <section className="appointment-wrapper">
              <section className="lab-report">
                <Appointments />
                <LabReports />
              </section>
              <PatientVitals />
            </section>
          </section>
          <section className="ai-chat">
            <h3>AI Assistant</h3>
            <section className="chat-window">
              <section className="message bot">Hello 👋 How can I assist you today?</section>
              <section className="message user">Show me recent lab results</section>
              <section className="message bot">Latest report: X-Ray Scan - 28 Jul 25</section>
            </section>
            <section className="chat-input">
              <input type="text" placeholder="Type your message..." />
              <button>Send</button>
            </section>
          </section>
        </section>
      </section>
    </section>
  );
};

export default Home;
