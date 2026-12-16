import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { btnGhost, btnPrimary } from "../lib/ui";
import Brand from "./Brand";

export default function Navbar() {
  const { user } = useAuth();
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
      <Brand />
      <nav className="flex items-center gap-2 sm:gap-6">
        <a href="/#features" className="hidden text-sm font-medium text-muted hover:text-ink sm:block">
          Features
        </a>
        {user ? (
          <Link to="/dashboard" className={btnPrimary}>
            Open dashboard
          </Link>
        ) : (
          <>
            <Link to="/login" className={btnGhost}>
              Log in
            </Link>
            <Link to="/register" className={`${btnPrimary} hidden sm:inline-flex`}>
              Get started
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
