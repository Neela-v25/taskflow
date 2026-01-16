import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDB } from "../../../../../lib/mongodb";
import Board from "../../../../../models/Board";
import List from "../../../../../models/List";
import Task from "../../../../../models/Task";

export async function GET(req, context) {
  try {
    await connectToDB();
    const { boardId } = await context.params;
    const board = await Board.findOne({_id: boardId});
    if (!board)
      return NextResponse.json(
        {
          error: "Board not found",
        },
        { status: 404 }
      );

    const lists = await List.find({ boardId }).lean();
    const tasks = await Task.find({ boardId }).populate("listId", "listName").lean();

    const tasksByList = {};
    for (const task of tasks) {
      const listId = task.listId._id.toString();
      if (!tasksByList[listId]) {
        tasksByList[listId] = [];
      }
      tasksByList[listId].push(task);
    }

    // 5️⃣ Attach tasks to lists
    const listsWithTasks = lists.map((list) => ({
      ...list,
      tasks: tasksByList[list._id.toString()] || [],
    }));

    const response = {
      board,
      lists: listsWithTasks,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.log("Error in fetching board data with id: ", error);
  }
}

export async function PATCH(req, context) {
  try {
    await connectToDB();
    const body = await req.json();
    const { boardId } = await context.params;
    const updatedBoard = await Board.findOneAndUpdate(
      {
        _id: boardId,
      },
      { $set: body },
      { new: true }
    );
    return NextResponse.json(updatedBoard, { status: 201 });
  } catch (error) {
    console.log("Error in updating board: ", error);
  }
}

export async function DELETE(req, context) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    await connectToDB();
    const { boardId } = await context.params;
    const response = await Board.findOneAndDelete({ _id: boardId }, { session });

    await List.deleteMany({ boardId }, { session });
    await Task.deleteMany({ boardId }, { session });

    await session.commitTransaction();

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.log("Error in deleting task: ", error);
  }
}

