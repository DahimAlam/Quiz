import React from "react";
import { Receipt as ReceiptIcon } from "lucide-react";
import { getCategory } from "../data/categories.js";
import { formatCurrency } from "../utils/format.js";

// The app's signature visual: a printed-receipt-style summary of the
// current month's spending, broken down by category.
export default function ReceiptSummary({ monthTotal, monthCount, byCategorySorted }) {
  return (
    <div className="receipt-card">
      <p className="receipt-title">
        <ReceiptIcon size={13} /> This month&rsquo;s total
      </p>
      <p className="receipt-total mono">{formatCurrency(monthTotal)}</p>
      <p className="receipt-caption">
        {monthCount} expense{monthCount === 1 ? "" : "s"} logged
      </p>
      <hr className="receipt-divider" />
      {byCategorySorted.length === 0 ? (
        <p className="receipt-empty">Nothing logged yet this month.</p>
      ) : (
        byCategorySorted.map(([id, amount]) => (
          <div className="receipt-line" key={id}>
            <span>{getCategory(id).label}</span>
            <span>{formatCurrency(amount)}</span>
          </div>
        ))
      )}
    </div>
  );
}
