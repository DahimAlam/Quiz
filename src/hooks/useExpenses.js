import { useState, useEffect, useCallback } from "react";
import { getSeedExpenses } from "../data/seed.js";

const STORAGE_KEY = "ledger.expenses.v1";

// Reads and writes expenses to localStorage so data survives a page refresh.
// Falls back to a small set of sample expenses on first run.
export function useExpenses() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (err) {
      console.warn("Could not read saved expenses, starting fresh.", err);
    }
    return getSeedExpenses();
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (err) {
      console.warn("Could not save expenses.", err);
    }
  }, [expenses]);

  const addExpense = useCallback((expense) => {
    setExpenses((prev) => [expense, ...prev]);
  }, []);

  const updateExpense = useCallback((expense) => {
    setExpenses((prev) => prev.map((e) => (e.id === expense.id ? expense : e)));
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return { expenses, addExpense, updateExpense, deleteExpense };
}
