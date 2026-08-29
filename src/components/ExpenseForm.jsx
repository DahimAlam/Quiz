import React, { useState } from "react";
import { CATEGORIES } from "../data/categories.js";
import { todayISO } from "../utils/format.js";

export default function ExpenseForm({ initial, onSave, onCancel }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [amount, setAmount] = useState(initial?.amount ?? "");
  const [category, setCategory] = useState(initial?.category || "food");
  const [date, setDate] = useState(initial?.date || todayISO());
  const [description, setDescription] = useState(initial?.description || "");
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = "Enter a title";

    const parsedAmount = parseFloat(amount);
    if (!amount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = "Enter an amount greater than 0";
    }
    if (!date) nextErrors.date = "Pick a date";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      id: initial?.id,
      title: title.trim(),
      amount: parsedAmount,
      category,
      date,
      description: description.trim(),
    });
  };

  return (
    <form className="expense-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="exp-title">Title</label>
        <input
          id="exp-title"
          type="text"
          placeholder="e.g. Grocery run"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <span className="err">{errors.title}</span>}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="exp-amount">Amount</label>
          <div className="amount-input">
            <span>$</span>
            <input
              id="exp-amount"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          {errors.amount && <span className="err">{errors.amount}</span>}
        </div>
        <div className="field">
          <label htmlFor="exp-date">Date</label>
          <input
            id="exp-date"
            type="date"
            value={date}
            max={todayISO()}
            onChange={(e) => setDate(e.target.value)}
          />
          {errors.date && <span className="err">{errors.date}</span>}
        </div>
      </div>

      <div className="field">
        <label>Category</label>
        <div className="category-grid">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            const active = category === c.id;
            return (
              <button
                type="button"
                key={c.id}
                className={"cat-choice" + (active ? " active" : "")}
                style={{ "--cat-color": c.color }}
                onClick={() => setCategory(c.id)}
              >
                <Icon size={16} strokeWidth={2} />
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="field">
        <label htmlFor="exp-desc">
          Description <span className="optional">(optional)</span>
        </label>
        <textarea
          id="exp-desc"
          rows={2}
          placeholder="Add a note..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn primary">
          {initial ? "Save changes" : "Add expense"}
        </button>
      </div>
    </form>
  );
}
