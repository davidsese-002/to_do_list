import { LogOut, Plus, Search } from "lucide-react";
import { FormEvent, useCallback, useEffect, useState } from "react";
import Brand from "../components/Brand";
import TodoItem from "../components/TodoItem";
import { useAuth } from "../context/AuthContext";
import { Priority, Stats, Todo, api, errMsg } from "../lib/api";
import { btnGhost, btnPrimary, field } from "../lib/ui";

type Filter = "all" | "active" | "completed";
const filters: Filter[] = ["all", "active", "completed"];

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [todos, setTodos] = useState<Todo[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, completed: 0, active: 0, overdue: 0 });
  const [filter, setFilter] = useState<Filter>("all");
  const [priorityFilter, setPriorityFilter] = useState<"" | Priority>("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [adding, setAdding] = useState(false);

  // Wait for a pause in typing before searching.
  useEffect(() => {
    const t = setTimeout(() => setQuery(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);

  const loadTodos = useCallback(async () => {
    try {
      setTodos(await api.listTodos({ status: filter, priority: priorityFilter, search: query }));
      setError("");
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setLoading(false);
    }
  }, [filter, priorityFilter, query]);

  const loadStats = useCallback(() => api.stats().then(setStats).catch(() => undefined), []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);
  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const refresh = () => Promise.all([loadTodos(), loadStats()]);

  async function run(action: () => Promise<unknown>) {
    try {
      await action();
      await refresh();
    } catch (e) {
      setError(errMsg(e));
    }
  }

  async function onAdd(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setAdding(true);
    await run(() => api.createTodo({ title: title.trim(), priority, dueDate: dueDate || null }));
    setTitle("");
    setDueDate("");
    setAdding(false);
  }

  const rate = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;
  const filtering = filter !== "all" || priorityFilter !== "" || query !== "";

  const statItems = [
    { label: "Total", value: stats.total },
    { label: "Active", value: stats.active },
    { label: "Completed", value: stats.completed },
    { label: "Overdue", value: stats.overdue, alert: stats.overdue > 0 },
  ];

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Brand />
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted sm:block">{user?.email}</span>
            <button onClick={logout} className={btnGhost}>
              <LogOut size={16} /> Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-8">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          {greeting()}, {user?.name.split(" ")[0]}
        </h1>
        <p className="mt-1 text-muted">
          {stats.active === 0
            ? "Nothing left on your list."
            : `You have ${stats.active} ${stats.active === 1 ? "task" : "tasks"} to finish.`}
        </p>

        {/* Overview */}
        <section aria-label="Overview" className="mt-6 rounded-2xl border border-line bg-white p-5">
          <dl className="grid grid-cols-2 gap-y-4 sm:grid-cols-4 sm:divide-x sm:divide-line">
            {statItems.map((s) => (
              <div key={s.label} className="sm:px-5 sm:first:pl-0">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className={`font-display text-3xl font-bold ${s.alert ? "text-coral" : ""}`}>{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-sm">
              <span className="text-muted">Completion rate</span>
              <span className="font-semibold">{rate}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-mint">
              <div className="h-full rounded-full bg-pine transition-all duration-300" style={{ width: `${rate}%` }} />
            </div>
          </div>
        </section>

        {/* Todos */}
        <section aria-label="Your todos" className="mt-6 rounded-2xl border border-line bg-white p-5">
          <form onSubmit={onAdd} className="grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]">
            <input className={field} placeholder="What needs doing?" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} aria-label="New task" />
            <select className={field} value={priority} onChange={(e) => setPriority(e.target.value as Priority)} aria-label="Priority">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <input className={field} type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} aria-label="Due date" />
            <button className={btnPrimary} disabled={adding || !title.trim()}>
              <Plus size={16} /> Add task
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex rounded-lg border border-line p-0.5" role="group" aria-label="Filter by status">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                    filter === f ? "bg-pine text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <select className={`${field} !w-auto`} value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value as "" | Priority)} aria-label="Filter by priority">
              <option value="">Any priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <div className="relative min-w-40 flex-1">
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input className={`${field} pl-9`} placeholder="Search tasks" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search tasks" />
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">
              {error}
            </p>
          )}

          {loading ? (
            <p className="py-10 text-center text-sm text-muted">Loading…</p>
          ) : todos.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">
              {filtering ? "No tasks match these filters." : "Your list is empty. Add your first task above."}
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-line">
              {todos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onToggle={(t) => run(() => api.updateTodo(t._id, { completed: !t.completed }))}
                  onRename={(t, newTitle) => run(() => api.updateTodo(t._id, { title: newTitle }))}
                  onDelete={(t) => run(() => api.deleteTodo(t._id))}
                />
              ))}
            </ul>
          )}

          {stats.completed > 0 && (
            <div className="mt-2 flex justify-end border-t border-line pt-3">
              <button onClick={() => run(() => api.clearCompleted())} className="text-sm font-medium text-muted hover:text-coral">
                Clear {stats.completed} completed
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
