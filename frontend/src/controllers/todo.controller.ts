import { Request } from "express";
import Todo from "../models/Todo";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";

const uid = (req: Request) => req.userId as string;
const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PRIORITIES = ["low", "medium", "high"];

export const getTodos = asyncHandler(async (req, res) => {
  const { status, priority, search } = req.query;
  const filter: Record<string, unknown> = { user: uid(req) };

  if (status === "active") filter.completed = false;
  if (status === "completed") filter.completed = true;
  if (typeof priority === "string" && PRIORITIES.includes(priority)) filter.priority = priority;
  if (typeof search === "string" && search.trim()) {
    filter.title = { $regex: escapeRegex(search.trim()), $options: "i" };
  }

  const todos = await Todo.find(filter).sort({ completed: 1, createdAt: -1 });
  res.json(todos);
});

export const getStats = asyncHandler(async (req, res) => {
  const user = uid(req);
  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);

  const [total, completed, overdue] = await Promise.all([
    Todo.countDocuments({ user }),
    Todo.countDocuments({ user, completed: true }),
    Todo.countDocuments({ user, completed: false, dueDate: { $lt: startOfToday } }),
  ]);

  res.json({ total, completed, active: total - completed, overdue });
});

export const createTodo = asyncHandler(async (req, res) => {
  const { title, priority, dueDate, category } = req.body;
  const todo = await Todo.create({
    title,
    priority,
    category,
    dueDate: dueDate ? new Date(dueDate) : null,
    user: uid(req),
  });
  res.status(201).json(todo);
});

export const updateTodo = asyncHandler(async (req, res) => {
  const update: Record<string, unknown> = { ...req.body };
  if ("dueDate" in update) update.dueDate = update.dueDate ? new Date(update.dueDate as string) : null;

  // Scoped to the owner so one user can never edit another user's todo.
  const todo = await Todo.findOneAndUpdate({ _id: req.params.id, user: uid(req) }, update, {
    new: true,
    runValidators: true,
  });
  if (!todo) throw new AppError(404, "Todo not found");
  res.json(todo);
});

export const deleteTodo = asyncHandler(async (req, res) => {
  const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: uid(req) });
  if (!todo) throw new AppError(404, "Todo not found");
  res.json({ message: "Todo deleted" });
});

export const clearCompleted = asyncHandler(async (req, res) => {
  const result = await Todo.deleteMany({ user: uid(req), completed: true });
  res.json({ deleted: result.deletedCount });
});
