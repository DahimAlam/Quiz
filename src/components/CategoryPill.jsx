import React from "react";
import { getCategory } from "../data/categories.js";

export default function CategoryPill({ id, size = 14 }) {
  const category = getCategory(id);
  const Icon = category.icon;
  return (
    <span className="cat-pill" style={{ "--cat-color": category.color }}>
      <Icon size={size} strokeWidth={2} />
      {category.label}
    </span>
  );
}
