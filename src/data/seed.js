import { uid } from "../utils/format.js";

// Sample data shown the first time the app runs, so charts and summaries
// aren't empty on a fresh install. Users can edit or delete these freely —
// they're stored in localStorage just like any expense they add.
export function getSeedExpenses() {
  const iso = (offsetDays) => {
    const d = new Date();
    d.setDate(d.getDate() - offsetDays);
    return d.toISOString().slice(0, 10);
  };

  return [
    { id: uid(), title: "Grocery run - Metro", amount: 62.4, category: "food", date: iso(2), description: "Weekly groceries" },
    { id: uid(), title: "Ride to airport", amount: 18.5, category: "transportation", date: iso(4), description: "" },
    { id: uid(), title: "Electricity bill", amount: 74, category: "bills", date: iso(9), description: "Monthly utility" },
    { id: uid(), title: "Movie night", amount: 24, category: "entertainment", date: iso(11), description: "Two tickets" },
    { id: uid(), title: "New sneakers", amount: 89.99, category: "shopping", date: iso(14), description: "" },
    { id: uid(), title: "Coffee with a friend", amount: 9.5, category: "food", date: iso(17), description: "" },
    { id: uid(), title: "Gym membership", amount: 40, category: "bills", date: iso(24), description: "Monthly fee" },
    { id: uid(), title: "Bus pass", amount: 30, category: "transportation", date: iso(31), description: "Monthly pass" },
    { id: uid(), title: "Design book", amount: 15.2, category: "shopping", date: iso(38), description: "" },
    { id: uid(), title: "Streaming plan", amount: 12.99, category: "entertainment", date: iso(45), description: "Monthly" },
  ];
}
