import { Check, Pencil, Trash2 } from "lucide-react";
import { KeyboardEvent, useState } from "react";
import { Todo } from "../lib/api";

const priorityStyle = {
  high: "bg-coral/10 text-coral",
  medium: "bg-marigold/25 text-[#7a5600]",
  low: "bg-mint text-pine-dark",
};

const todayISO = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local time

interface Props {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onRename: (todo: Todo, title: string) => void;
  onDelete: (todo: Todo) => void;
}

export default function TodoItem({ todo, onToggle, onRename, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const overdue = !todo.completed && todo.dueDate !== null && todo.dueDate.slice(0, 10) < todayISO();
  const due = todo.dueDate
    ? new Date(todo.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric", timeZone: "UTC" })
    : null;

  function save() {
    const title = draft.trim();
    setEditing(false);
    if (title && title !== todo.title) onRename(todo, title);
    else setDraft(todo.title);
  }

  function onKey(e: KeyboardEvent) {
    if (e.key === "Enter") save();
    if (e.key === "Escape") {
      setDraft(todo.title);
      setEditing(false);
    }
  }

  return (
    <li className="flex items-center gap-3 py-3">
      <button
        onClick={() => onToggle(todo)}
        aria-label={todo.completed ? "Mark as not done" : "Mark as done"}
        aria-pressed={todo.completed}
        className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition-colors ${
          todo.completed ? "border-pine bg-pine text-white" : "border-line hover:border-pine"
        }`}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={onKey}
            maxLength={200}
            className="w-full rounded-md border border-pine bg-white px-2 py-1 text-sm"
            aria-label="Edit task title"
          />
        ) : (
          <p className={`truncate text-sm ${todo.completed ? "text-muted line-through" : ""}`}>{todo.title}</p>
        )}
        {due && (
          <p className={`mt-0.5 text-xs ${overdue ? "font-medium text-coral" : "text-muted"}`}>
            {overdue ? "Overdue · " : "Due "}
            {due}
          </p>
        )}
      </div>

      <span className={`hidden rounded-full px-2 py-0.5 text-xs font-medium capitalize sm:inline ${priorityStyle[todo.priority]}`}>
        {todo.priority}
      </span>

      <button onClick={() => setEditing(true)} aria-label="Edit task" className="rounded-md p-1.5 text-muted hover:bg-mint hover:text-ink">
        <Pencil size={16} />
      </button>
      <button onClick={() => onDelete(todo)} aria-label="Delete task" className="rounded-md p-1.5 text-muted hover:bg-coral/10 hover:text-coral">
        <Trash2 size={16} />
      </button>
    </li>
  );
}
