import { Router } from "express";
import {
  clearCompleted,
  createTodo,
  deleteTodo,
  getStats,
  getTodos,
  updateTodo,
} from "../controllers/todo.controller";
import { protect } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { createTodoSchema, updateTodoSchema } from "../validators/todo.validators";

const router = Router();

router.use(protect);

router.get("/", getTodos);
router.get("/stats", getStats);
router.post("/", validate(createTodoSchema), createTodo);
router.delete("/completed", clearCompleted);
router.patch("/:id", validate(updateTodoSchema), updateTodo);
router.delete("/:id", deleteTodo);

export default router;
