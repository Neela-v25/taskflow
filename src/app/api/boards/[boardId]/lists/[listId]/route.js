import { NextResponse } from "next/server";
import mongoose from "mongoose";
import List from "../../../../../../../models/List";
import Task from "../../../../../../../models/Task";
import { connectToDB } from "../../../../../../../lib/mongodb";
import { logActivity } from "../../../../../../../lib/logActivity";

export async function PATCH(req, context) {
  try {
    await connectToDB();
    const { boardId, listId } = await context.params;
    const body = await req.json();
    console.log("patch body: ", body);
    const updatedFields = await List.findOneAndUpdate(
      { _id: listId },
      { $set: body.updatedList },
      { new: true }
    );
    // add activity log
    await logActivity({
      userId: body.updatedBy,
      boardId,
      entityId: listId,
      entityType: "List",
      action: "UPDATED",
      metadata: { ...body.updatedList, entityName: updatedFields.listName },
    });

    return NextResponse.json(updatedFields);
  } catch (error) {
    console.log("Error in updating the list: ", error);
  }
}

export async function DELETE(req, context) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    await connectToDB();
    const { boardId, listId } = await context.params;
    const body = await req.json();
    const response = await List.findOneAndDelete({ _id: listId }, { session });
    await Task.deleteMany({ boardId, listId }, { session });
    //add activity log
    await logActivity(
      {
        userId: body.updatedBy,
        boardId,
        entityId: listId,
        entityType: "List",
        action: "DELETED",
        metadata: { entityName: response.listName },
      },
      session
    );
    await session.commitTransaction();
    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.log("Error in deleting list: ", error);
  }
}
