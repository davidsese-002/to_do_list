const BASE = import.meta.env.VITE_API_URL ?? "/api";
const TOKEN_KEY = "token";

export type Priority = "low" | "medium" | "high";

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  category?: string;
  createdAt: string;
}

export interface Stats {
  total: number;
  completed: number;
  active: number;
  overdue: number;
}

export interface TodoInput {
  title?: string;
  completed?: boolean;
  priority?: Priority;
  dueDate?: string | null;
}

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  let res: Response;
  try {
    res = await fetch(BASE + path, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Can't reach the server. Check that the API is running.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message ?? "Request failed");
  return data as T;
}

interface AuthResponse {
  user: User;
  token: string;
}

export const api = {
  register: (name: string, email: string, password: string) =>
    request<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) }),
  login: (email: string, password: string) =>
    request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  me: () => request<{ user: User }>("/auth/me"),

  listTodos: (params: { status?: string; priority?: string; search?: string }) => {
    const qs = new URLSearchParams();
    if (params.status && params.status !== "all") qs.set("status", params.status);
    if (params.priority) qs.set("priority", params.priority);
    if (params.search) qs.set("search", params.search);
    return request<Todo[]>(`/todos${qs.size ? `?${qs}` : ""}`);
  },
  stats: () => request<Stats>("/todos/stats"),
  createTodo: (input: TodoInput) => request<Todo>("/todos", { method: "POST", body: JSON.stringify(input) }),
  updateTodo: (id: string, input: TodoInput) =>
    request<Todo>(`/todos/${id}`, { method: "PATCH", body: JSON.stringify(input) }),
  deleteTodo: (id: string) => request<{ message: string }>(`/todos/${id}`, { method: "DELETE" }),
  clearCompleted: () => request<{ deleted: number }>("/todos/completed", { method: "DELETE" }),
};
