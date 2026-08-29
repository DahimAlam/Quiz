import React, { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Tabs from "./components/Tabs.jsx";
import StatCard from "./components/StatCard.jsx";
import ReceiptSummary from "./components/ReceiptSummary.jsx";
import CategoryChart from "./components/CategoryChart.jsx";
import MonthlyChart from "./components/MonthlyChart.jsx";
import Toolbar from "./components/Toolbar.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import ExpenseModal from "./components/ExpenseModal.jsx";
import { useExpenses } from "./hooks/useExpenses.js";
import { getCategory } from "./data/categories.js";
import { formatCurrency, monthKey, monthLabel, todayISO } from "./utils/format.js";

export default function App() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useExpenses();

  const [tab, setTab] = useState("overview");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const openAddForm = () => {
    setEditing(null);
    setShowForm(true);
  };
  const openEditForm = (expense) => {
    setEditing(expense);
    setShowForm(true);
  };
  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };
  const handleSave = (expense) => {
    if (editing) updateExpense(expense);
    else addExpense(expense);
    closeForm();
  };

  const thisMonthKey = monthKey(todayISO());

  const stats = useMemo(() => {
    const all = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const monthExpenses = expenses.filter((e) => monthKey(e.date) === thisMonthKey);
    const month = monthExpenses.reduce((sum, e) => sum + Number(e.amount), 0);

    const byCategory = {};
    monthExpenses.forEach((e) => {
      byCategory[e.category] = (byCategory[e.category] || 0) + Number(e.amount);
    });
    const byCategorySorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

    const dayOfMonth = new Date().getDate();
    const dailyAvg = month / Math.max(dayOfMonth, 1);

    const now = new Date();
    const monthlyTotals = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      return {
        key,
        label: monthLabel(key),
        total: expenses.filter((e) => monthKey(e.date) === key).reduce((s, e) => s + Number(e.amount), 0),
      };
    });

    const prevDate = new Date();
    prevDate.setMonth(prevDate.getMonth() - 1);
    const prevMonthKey = monthKey(prevDate.toISOString().slice(0, 10));
    const prevMonthTotal = expenses
      .filter((e) => monthKey(e.date) === prevMonthKey)
      .reduce((s, e) => s + Number(e.amount), 0);
    const momDelta = prevMonthTotal > 0 ? ((month - prevMonthTotal) / prevMonthTotal) * 100 : null;

    return {
      all,
      month,
      byCategorySorted,
      topCategory: byCategorySorted[0],
      dailyAvg,
      monthlyTotals,
      count: expenses.length,
      monthCount: monthExpenses.length,
      momDelta,
    };
  }, [expenses, thisMonthKey]);

  const pieData = stats.byCategorySorted.map(([id, value]) => {
    const category = getCategory(id);
    return { id, name: category.label, value, color: category.color };
  });

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((e) => (filterCategory === "all" ? true : e.category === filterCategory))
      .filter((e) => {
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return e.title.toLowerCase().includes(q) || (e.description || "").toLowerCase().includes(q);
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [expenses, search, filterCategory]);

  return (
    <div className="ledger-app">
      <div className="app-shell">
        <Header onAddExpense={openAddForm} />
        <Tabs active={tab} onChange={setTab} />

        {tab === "overview" ? (
          <>
            <div className="stat-grid">
              <StatCard
                label="This month"
                value={formatCurrency(stats.month)}
                sub={
                  stats.momDelta === null
                    ? "No data for last month"
                    : `${stats.momDelta >= 0 ? "+" : ""}${stats.momDelta.toFixed(0)}% vs last month`
                }
                tone={stats.momDelta === null ? "" : stats.momDelta >= 0 ? "up" : "down"}
              />
              <StatCard label="Total tracked" value={formatCurrency(stats.all)} sub={`${stats.count} expenses logged`} />
              <StatCard
                label="Top category"
                value={stats.topCategory ? getCategory(stats.topCategory[0]).label : "\u2014"}
                sub={stats.topCategory ? `${formatCurrency(stats.topCategory[1])} this month` : "Add an expense to see this"}
              />
              <StatCard label="Daily average" value={formatCurrency(stats.dailyAvg)} sub="This month, per day" />
            </div>

            <div className="dash-grid">
              <ReceiptSummary
                monthTotal={stats.month}
                monthCount={stats.monthCount}
                byCategorySorted={stats.byCategorySorted}
              />
              <CategoryChart data={pieData} />
            </div>

            <MonthlyChart data={stats.monthlyTotals} />
          </>
        ) : (
          <>
            <Toolbar
              search={search}
              onSearchChange={setSearch}
              filterCategory={filterCategory}
              onFilterChange={setFilterCategory}
            />
            <ExpenseList
              expenses={filteredExpenses}
              hasAnyExpenses={expenses.length > 0}
              onEdit={openEditForm}
              onDelete={deleteExpense}
              onAddExpense={openAddForm}
            />
          </>
        )}
      </div>

      {showForm && <ExpenseModal editing={editing} onSave={handleSave} onClose={closeForm} />}
    </div>
  );
}
