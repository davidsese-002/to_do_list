import { Link } from "react-router-dom";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-xs">
          <Brand />
          <p className="mt-3 text-sm leading-relaxed text-muted">
            A calm place for the things you need to get done.
          </p>
        </div>
        <div>
          <h3 className="font-display font-bold">Product</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><a href="/#features" className="hover:text-ink">Features</a></li>
            <li><Link to="/dashboard" className="hover:text-ink">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display font-bold">Account</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link to="/login" className="hover:text-ink">Log in</Link></li>
            <li><Link to="/register" className="hover:text-ink">Create account</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted">
          © {new Date().getFullYear()} Tickoff. Built with MongoDB, Express, React and Node.
        </p>
      </div>
    </footer>
  );
}
