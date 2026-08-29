import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { formatCurrency } from "../utils/format.js";

export default function MonthlyChart({ data }) {
  return (
    <div className="chart-card">
      <h3>Monthly overview</h3>
      <p className="chart-sub">Total spending, last 6 months</p>
      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#D9D3C0" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#5B6672" }} axisLine={{ stroke: "#D9D3C0" }} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#8B93A0" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} width={50} />
            <Tooltip formatter={(v) => formatCurrency(v)} cursor={{ fill: "rgba(217,211,192,0.3)" }} />
            <Bar dataKey="total" fill="#24303D" radius={[4, 4, 0, 0]} maxBarSize={44} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
