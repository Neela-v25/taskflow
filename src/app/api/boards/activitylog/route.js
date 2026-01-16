import { NextResponse } from "next/server";
import { connectToDB } from "../../../../../lib/mongodb";
import Activity from "../../../../../models/ActivityLog";

export async function GET(req) {
  try {
    await connectToDB();
    const { searchParams } = new URL(req.url);
    const boardId = searchParams.get("boardId");
    const limit = Number(searchParams.get("limit")) || 10;
    const skip = Number(searchParams.get("skip")) || 0;
    const entityId = searchParams.get("entityId");
    const query = {boardId};
    if(entityId){
      query.entityId = entityId;
    }

    const logs = await Activity.find(query).populate("userId", "name").sort({ createdAt: -1 }).skip(skip).limit(limit);

    return NextResponse.json(logs);
  } catch (error) {
    console.log("Error in posting activity log: ", error);
  }
}
