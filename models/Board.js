import mongoose from "mongoose";

const BoardSchema = mongoose.Schema(
  {
    boardName: { type: String, required: true },
    boardDesc: String,
    boardTheme: String,
    collaborators: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    isOpen: { type: Boolean, required: true, default: true },
  },
  { timeStamps: true }
);

export default mongoose.models.Board || mongoose.model("Board", BoardSchema);
