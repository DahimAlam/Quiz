import React from "react";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "expenses", label: "All expenses" },
];

export default function Tabs({ active, onChange }) {
  return (
    <div className="tabs">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={"tab-btn" + (active === tab.id ? " active" : "")}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
