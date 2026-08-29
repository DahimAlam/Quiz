import React from "react";
import { CalendarDays, Plus } from "lucide-react";
import ExpenseRow from "./ExpenseRow.jsx";

export default function ExpenseList({ expenses, hasAnyExpenses, onEdit, onDelete, onAddExpense }) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <CalendarDays size={30} style={{ margin: "0 auto", color: "#8B93A0" }} />
        <h3>No expenses found</h3>
        <p>
          {hasAnyExpenses
            ? "Try a different search or filter."
            : "Add your first expense to start tracking."}
        </p>
        {!hasAnyExpenses && (
          <button className="btn primary" onClick={onAddExpense}>
            <Plus size={16} /> Add expense
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <ExpenseRow key={expense.id} expense={expense} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
