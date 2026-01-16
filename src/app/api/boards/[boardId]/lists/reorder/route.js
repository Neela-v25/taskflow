import { NextResponse } from "next/server";
import List from "../../../../../../../models/List";
import { connectToDB } from "../../../../../../../lib/mongodb";

export async function PUT(req) {
  await connectToDB();
  const { listId, position } = await req.json();

  await List.findByIdAndUpdate(listId, { position });

  return NextResponse.json({ success: true });
}
