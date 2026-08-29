import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { formatCurrency } from "../utils/format.js";

export default function CategoryChart({ data }) {
  return (
    <div className="chart-card">
      <h3>Spending by category</h3>
      <p className="chart-sub">This month&rsquo;s breakdown</p>
      {data.length === 0 ? (
        <p className="receipt-empty">No expenses yet this month.</p>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <div style={{ width: 160, height: 160, flexShrink: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={44}
                  outerRadius={72}
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {data.map((d) => (
                    <Cell key={d.id} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="legend-list" style={{ flex: 1, minWidth: 160 }}>
            {data.map((d) => (
              <div className="legend-row" key={d.id}>
                <span className="legend-dot" style={{ background: d.color }} />
                <span className="legend-name">{d.name}</span>
                <span className="legend-val">{formatCurrency(d.value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
