import mongoose from "mongoose";

const ListSchema = new mongoose.Schema(
  {
    boardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Board",
      required: true,
    },
    listName: {
      type: String,
      required: true,
    },
    listTheme: {
        type: String,
        default: "bg-white"
    },
    position: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.List || mongoose.model("List", ListSchema);