import { NextResponse } from "next/server";
import { connectToDB } from "../../../../../../../../lib/mongodb";
import Task from "../../../../../../../../models/Task";
import mongoose from "mongoose";
import { logActivity } from "../../../../../../../../lib/logActivity";

export async function GET(req, context) {
  try {
    await connectToDB();
    const { boardId, listId } = await context.params;
    const tasks = await Task.find({ boardId, listId });
    return NextResponse.json(tasks, { status: 200 });
  } catch (error) {
    console.log("Error in fetching all tasks:", error);
  }
}

export async function POST(req, context) {
  try {
    await connectToDB();
    const { boardId, listId } = await context.params;
    const body = await req.json();

    if (!mongoose.Types.ObjectId.isValid(boardId))
      return NextResponse.json({ error: "Invalid board ID" }, { status: 400 });

    const lastTask = await Task.findOne({ listId })
      .sort({ order: -1 })
      .select("order");

    const order = lastTask ? lastTask.order + 1000 : 1000;
    const newTask = await Task.create({
      ...body,
      boardId,
      order,
    });

    await logActivity({
      userId: body.createdBy,
      boardId,
      entityId: newTask._id,
      entityType: "Card",
      action: "CREATE",
      metadata: { ...body, taskName: newTask.taskName },
    });

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    console.log("Error in creating task:", error);
  }
}
