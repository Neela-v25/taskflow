import Board from "../../../../models/Board";
import { connectToDB } from "../../../../lib/mongodb";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectToDB();
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    const boards = await Board.find({
      $or: [{ owner: userId }, { collaborators: userId }],
    }).lean();

    return NextResponse.json(boards, { status: 200 });
  } catch (error) {
    console.log("Error in getting boards data: ", error);
  }
}

export async function POST(req) {
  try {
    await connectToDB();
    const body = await req.json();
    const board = await Board.create(body);
    return Response.json(board);
  } catch (error) {
    console.log("Error in creating board: ", error);
  }
}