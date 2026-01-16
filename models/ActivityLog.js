import mongoose from "mongoose";

const ActivityLogSchema = mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    boardId: { type: mongoose.Schema.Types.ObjectId, ref: "Board" },
    entityId: String,
    entityType: String,
    action: String,
    metadata: Object,
  },
  { timestamps: true }
);

export default mongoose.models.Activity ||
  mongoose.model("Activity", ActivityLogSchema);
