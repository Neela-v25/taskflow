import Comment from "../../../../../../../../../../models/Comment";
import { connectToDB } from "../../../../../../../../../../lib/mongodb";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(req, context) {
  try {
    await connectToDB();
    const { taskId } = await context.params;
    const comments = await Comment.find({ taskId }).populate("author", "name").sort({ createdAt: -1 })
    return NextResponse.json(comments, { status: 200 });
  } catch (err) {
    console.log("Error in fetching comments: ", err);
  }
}

export async function POST(req, context) {
  try {
    await connectToDB();
    const { boardId, taskId } = await context.params;
    const body = await req.json();

    if (
      !mongoose.Types.ObjectId.isValid(boardId) ||
      !mongoose.Types.ObjectId.isValid(taskId)
    ) {
      return NextResponse.json(
        { error: "Invalid board Id or task Id" },
        { status: 400 }
      );
    }

    const comment = await Comment.create(body);

    return NextResponse.json(comment, { status: 201 });
  } catch (err) {
    console.log("Error in posting comments: ", err);
  }
}
