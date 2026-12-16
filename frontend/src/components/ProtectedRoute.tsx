import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-10 text-center text-muted">Loading your list…</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
