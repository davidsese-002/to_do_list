import { z } from "zod";

const priority = z.enum(["low", "medium", "high"]);

const dueDate = z
  .string()
  .refine((value) => !Number.isNaN(Date.parse(value)), "must be a valid date")
  .nullable();

export const createTodoSchema = z.object({
  title: z.string({ required_error: "is required" }).trim().min(1, "is required").max(200, "is too long"),
  priority: priority.optional(),
  dueDate: dueDate.optional(),
  category: z.string().trim().max(30).optional(),
});

export const updateTodoSchema = createTodoSchema.partial().extend({
  completed: z.boolean().optional(),
});
