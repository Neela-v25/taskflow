import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema(
  {
    taskName: { type: String, required: true },
    boardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Board",
      required: true,
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    listId: { type: mongoose.Schema.Types.ObjectId, ref: "List", required: true },
    taskDesc: String,
    dueDate: String,
    archived: { type: Boolean, default: false },
    order: { type: Number, required: true },
    checkList: { type: Array, default: [] },
    label: { type: String, default: "" },
    commentsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);
