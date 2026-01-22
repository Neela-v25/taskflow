import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Task from "../../../../../../../../../models/Task";
import Comment from "../../../../../../../../../models/Comment";
import Activity from "../../../../../../../../../models/ActivityLog";
import { connectToDB } from "../../../../../../../../../lib/mongodb";
import { logActivity } from "../../../../../../../../../lib/logActivity";

export async function PATCH(req, context) {
  try {
    await connectToDB();
    const { boardId, taskId } = await context.params;
    const body = await req.json();
    console.log("patch body: ", body);
    const updatedFields = await Task.findOneAndUpdate(
      { _id: taskId },
      { $set: body.updatedTask },
      { new: true }
    );
    //add activity log
    await logActivity({
      userId: body.updatedBy,
      boardId,
      entityId: taskId,
      entityType: "Card",
      action: "UPDATED",
      metadata: { ...body.updatedTask, entityName: updatedFields.taskName },
    });

    return NextResponse.json(updatedFields);
  } catch (error) {
    console.log("Error in updating the task: ", error);
  }
}

export async function DELETE(req, context) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    await connectToDB();
    const { boardId, taskId } = await context.params;
    const body = await req.json();
    const response = await Task.findOneAndDelete({ _id: taskId }, { session });

    await Comment.deleteMany({ taskId }, { session });

    await Activity.deleteMany(
      {
        entityId: taskId.toString(),
        entityType: "Card",
      },
      { session }
    );

    //add activity log
    await logActivity(
      {
        userId: body.updatedBy,
        boardId,
        entityId: taskId,
        entityType: "Card",
        action: "DELETED",
        metadata: { entityName: response.taskName },
      },
      session
    );

    await session.commitTransaction();

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.log("Error in deleting task: ", error);
  }
}
