import { CalendarClock, LayoutDashboard, Search, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import TodoDemo from "../components/TodoDemo";
import { btnGhost, btnPrimary } from "../lib/ui";

const features = [
  {
    icon: CalendarClock,
    title: "Priorities and due dates",
    text: "Mark what's urgent and set a date. Overdue tasks turn red so nothing slips by quietly.",
  },
  {
    icon: Search,
    title: "Search and filters",
    text: "Find a task by name, or narrow the list to active, completed or high-priority items.",
  },
  {
    icon: LayoutDashboard,
    title: "A dashboard that keeps count",
    text: "See your total, active, completed and overdue tasks, plus your completion rate, at a glance.",
  },
  {
    icon: ShieldCheck,
    title: "Private to your account",
    text: "Only you can see or change your tasks. Passwords are hashed and checked against known data breaches.",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Finish what you start today.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Tickoff keeps your tasks, priorities and due dates in one clean list, so you always know what to do next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className={`${btnPrimary} px-6 py-3 text-base`}>
              Create free account
            </Link>
            <Link to="/login" className={`${btnGhost} px-6 py-3 text-base`}>
              Log in
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted">Free to use. Your list is saved to your account.</p>
        </div>
        <TodoDemo />
      </section>

      {/* Main */}
      <section id="features" className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Everything a daily list needs, and nothing it doesn't.
            </h2>
            <p className="mt-4 max-w-md text-muted">
              No boards, no sprints, no setup. Add a task, give it a priority and get on with your day.
            </p>
          </div>
          <ul className="divide-y divide-line">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 py-6 first:pt-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-pine">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                  <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-pine px-8 py-12 text-white sm:flex-row sm:items-center sm:px-12">
          <h2 className="max-w-md font-display text-3xl font-bold leading-tight">
            Start your list in under a minute.
          </h2>
          <Link
            to="/register"
            className="rounded-lg bg-marigold px-6 py-3 font-semibold text-ink transition-colors hover:bg-[#ffc84d]"
          >
            Create free account
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
