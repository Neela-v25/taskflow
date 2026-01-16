import { NextResponse } from "next/server";
import { connectToDB } from "../../../../../../lib/mongodb";
import List from "../../../../../../models/List";
import Task from "../../../../../../models/Task";
import mongoose from "mongoose";

export async function GET(req, context) {
  try {
    await connectToDB();
    const { boardId } = await context.params;
    const lists = await List.find({ boardId }).sort({ position: 1 }).lean();

    const tasks = await Task.find({ boardId }).populate("listId", "listName").sort({ order: 1 }).lean();

    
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

    return NextResponse.json(listsWithTasks, { status: 200 });
  } catch (error) {
    console.log("Error in fetching all lists:", error);
  }
}

export async function POST(req, context) {
  try {
    await connectToDB();
    const { boardId } = await context.params;
    const body = await req.json();

    if (!mongoose.Types.ObjectId.isValid(boardId))
      return NextResponse.json({ error: "Invalid board ID" }, { status: 400 });

    const lastList = await List.findOne({ boardId })
      .sort({ position: -1 })
      .select("position");

    // 2. Assign sparse position
    const position = lastList ? lastList.position + 1000 : 1000;

    const newList = await List.create({
      ...body,
      position,
      boardId,
    });

    return NextResponse.json(newList, { status: 201 });
  } catch (error) {
    console.log("Error in creating list:", error);
  }
}
