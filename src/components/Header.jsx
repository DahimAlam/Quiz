import React from "react";
import { Plus, Receipt as ReceiptIcon } from "lucide-react";

export default function Header({ onAddExpense }) {
  return (
    <div className="app-header">
      <div className="brand">
        <div className="brand-mark">
          <ReceiptIcon size={22} strokeWidth={1.8} />
        </div>
        <div>
          <h1>Ledger</h1>
          <p>Your everyday expense tracker</p>
        </div>
      </div>
      <button className="btn primary" onClick={onAddExpense}>
        <Plus size={16} /> Add expense
      </button>
    </div>
  );
}
