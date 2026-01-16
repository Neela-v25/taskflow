import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Task from "../../../../../../../../../models/Task";
import { connectToDB } from "../../../../../../../../../lib/mongodb";

export async function PUT(req, context) {
  try {
    await connectToDB();

    const { boardId, listId } = await context.params;
    const { taskId, order, newListId } = await req.json();

    const targetListId = newListId || listId;

    // Find and update the task
    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(taskId),
        boardId: new mongoose.Types.ObjectId(boardId),
      },
      {
        $set: {
          listId: new mongoose.Types.ObjectId(targetListId),
          order: order,
        },
      },
      { new: true } // Return the updated document
    );

    if (!updatedTask) {
      console.error("Task not found:", taskId);
      return NextResponse.json(
        { success: false, error: "Task not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      task: updatedTask 
    }, { status: 200 });
  } catch (error) {
    console.error("Error in reorder:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
