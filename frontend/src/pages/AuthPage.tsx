import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Brand from "../components/Brand";
import { useAuth } from "../context/AuthContext";
import { errMsg } from "../lib/api";
import { btnPrimary, field } from "../lib/ui";

export default function AuthPage({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const { user, login, register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (isRegister) await register(name, email, password);
      else await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-5 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Brand />
        </div>
        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
          <h1 className="font-display text-2xl font-bold">{isRegister ? "Create your account" : "Welcome back"}</h1>

          {isRegister && (
            <label className="block text-sm font-medium">
              Name
              <input className={`${field} mt-1`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </label>
          )}
          <label className="block text-sm font-medium">
            Email
            <input className={`${field} mt-1`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input
              className={`${field} mt-1`}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isRegister ? "new-password" : "current-password"}
              minLength={isRegister ? 12 : undefined}
              required
            />
            {isRegister && <span className="mt-1 block text-xs font-normal text-muted">Use at least 12 characters.</span>}
          </label>

          {error && (
            <p role="alert" className="rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">
              {error}
            </p>
          )}

          <button className={`${btnPrimary} w-full`} disabled={busy}>
            {busy ? "Please wait…" : isRegister ? "Create account" : "Log in"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted">
          {isRegister ? "Already have an account? " : "New to Tickoff? "}
          <Link to={isRegister ? "/login" : "/register"} className="font-semibold text-pine hover:underline">
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </p>
      </div>
    </div>
  );
}
