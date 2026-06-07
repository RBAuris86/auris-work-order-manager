import WorkOrderTable from "./components/WorkOrderTable";
import "./styles/globals.css";

export default function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">AURIS Technologies Demo</p>
        <h1>Work Order Manager</h1>
        <p>
          A digital work order system for tracking requests, priorities,
          departments, assignments, and operational status.
        </p>
      </section>

      <section className="metrics-grid">
        <div className="metric-card">
          <span>Open</span>
          <strong>1</strong>
        </div>
        <div className="metric-card">
          <span>In Progress</span>
          <strong>1</strong>
        </div>
        <div className="metric-card">
          <span>Completed</span>
          <strong>1</strong>
        </div>
        <div className="metric-card">
          <span>High Priority</span>
          <strong>1</strong>
        </div>
      </section>

      <WorkOrderTable />
    </main>
  );
}