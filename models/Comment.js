import mongoose from "mongoose";

const AttachmentsSchema = new mongoose.Schema(
  {
    originalName: String, // invoice.pdf
    publicId: String, // cloudinary public_id
    resourceType: {
      type: String,
      enum: ["image", "video", "raw"],
      default: "raw",
    },
    mimeType: String, // application/pdf
    size: Number, // bytes
    url: String, // secure_url
  },
  { timestamps: true }
);

const CommentSchema = new mongoose.Schema(
  {
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: String,
    link: {
      start: {
        type: Number,
      },
      end: {
        type: Number,
      },
      url: {
        type: String,
      },
    },
    attachments: [AttachmentsSchema],
  },
  { timestamps: true }
);

export default mongoose.models.Comment ||
  mongoose.model("Comment", CommentSchema);
