import { Check } from "lucide-react";
import { useState } from "react";

const initial = [
  { id: 1, title: "Send the invoice to Amina", tag: "High", done: true },
  { id: 2, title: "Book dentist for Thursday", tag: "Medium", done: true },
  { id: 3, title: "Draft the Q1 plan", tag: "High", done: false },
  { id: 4, title: "Renew the domain name", tag: "Low", done: false },
  { id: 5, title: "Pick up groceries", tag: "Low", done: false },
];

const tagStyle: Record<string, string> = {
  High: "bg-coral/10 text-coral",
  Medium: "bg-marigold/25 text-[#7a5600]",
  Low: "bg-mint text-pine-dark",
};

// A working preview of the product: visitors can tick tasks off right in the hero.
export default function TodoDemo() {
  const [items, setItems] = useState(initial);
  const done = items.filter((i) => i.done).length;
  const pct = Math.round((done / items.length) * 100);

  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_20px_50px_-20px_rgba(14,107,92,0.35)] sm:p-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">Today</h2>
          <p className="text-sm text-muted">{done} of {items.length} done</p>
        </div>
        <span className="font-display text-3xl font-bold text-pine">{pct}%</span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-mint" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-pine transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>

      <ul className="mt-4 divide-y divide-line">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => setItems(items.map((i) => (i.id === item.id ? { ...i, done: !i.done } : i)))}
              className="flex w-full items-center gap-3 py-3 text-left"
              aria-pressed={item.done}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition-colors ${
                  item.done ? "border-pine bg-pine text-white" : "border-line"
                }`}
              >
                {item.done && <Check size={14} strokeWidth={3} />}
              </span>
              <span className={`flex-1 text-sm ${item.done ? "text-muted line-through" : ""}`}>{item.title}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tagStyle[item.tag]}`}>{item.tag}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">This is a live preview. Tap a task to tick it off.</p>
    </div>
  );
}
