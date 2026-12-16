import { Schema, Types, model } from "mongoose";

export type Priority = "low" | "medium" | "high";

export interface ITodo {
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate: Date | null;
  category?: string;
  user: Types.ObjectId;
}

const todoSchema = new Schema<ITodo>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    completed: { type: Boolean, default: false },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    dueDate: { type: Date, default: null },
    category: { type: String, trim: true, maxlength: 30 },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  },
  { timestamps: true }
);

export default model<ITodo>("Todo", todoSchema);
