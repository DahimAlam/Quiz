import React, { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { getCategory } from "../data/categories.js";
import { formatCurrency, formatDate } from "../utils/format.js";
import CategoryPill from "./CategoryPill.jsx";

export default function ExpenseRow({ expense, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const category = getCategory(expense.category);

  return (
    <div className="expense-row">
      <div className="expense-row-main">
        <span className="row-dot" style={{ background: category.color }} />
        <div className="row-text">
          <p className="row-title">{expense.title}</p>
          <p className="row-meta">
            {formatDate(expense.date)}
            {expense.description ? ` \u00b7 ${expense.description}` : ""}
          </p>
        </div>
      </div>
      <div className="row-side">
        <CategoryPill id={expense.category} size={12} />
        <span className="row-amount">{formatCurrency(expense.amount)}</span>
        <div className="row-actions">
          {!confirming ? (
            <>
              <button className="icon-btn" onClick={() => onEdit(expense)} aria-label="Edit expense">
                <Pencil size={15} />
              </button>
              <button className="icon-btn danger" onClick={() => setConfirming(true)} aria-label="Delete expense">
                <Trash2 size={15} />
              </button>
            </>
          ) : (
            <>
              <button className="btn tiny danger" onClick={() => onDelete(expense.id)}>
                Delete
              </button>
              <button className="btn tiny ghost" onClick={() => setConfirming(false)}>
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
