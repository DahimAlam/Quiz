import React from "react";

export default function StatCard({ label, value, sub, tone }) {
  return (
    <div className="stat-card">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      {sub && <p className={"stat-sub" + (tone ? " " + tone : "")}>{sub}</p>}
    </div>
  );
}
