import React from "react";
import { Search, ChevronDown } from "lucide-react";
import { CATEGORIES } from "../data/categories.js";

export default function Toolbar({ search, onSearchChange, filterCategory, onFilterChange }) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <Search size={15} />
        <input
          placeholder="Search expenses..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="select-wrap">
        <select
          className="filter-select"
          value={filterCategory}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <ChevronDown size={14} />
      </div>
    </div>
  );
}
