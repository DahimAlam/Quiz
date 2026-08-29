import { UtensilsCrossed, Car, ShoppingBag, FileText, Film, CircleEllipsis } from "lucide-react";

// Central place to define expense categories. Add a new category here and
// it will automatically appear in the form, filters, and charts.
export const CATEGORIES = [
  { id: "food", label: "Food", color: "#A8412E", icon: UtensilsCrossed },
  { id: "transportation", label: "Transportation", color: "#B07C25", icon: Car },
  { id: "shopping", label: "Shopping", color: "#7C5CA6", icon: ShoppingBag },
  { id: "bills", label: "Bills", color: "#2E6E52", icon: FileText },
  { id: "entertainment", label: "Entertainment", color: "#3C6E8F", icon: Film },
  { id: "other", label: "Other", color: "#8A8272", icon: CircleEllipsis },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const getCategory = (id) => CATEGORY_MAP[id] || CATEGORY_MAP.other;
