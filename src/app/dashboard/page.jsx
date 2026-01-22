import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import NavBar from "../../components/NavBar";
import { connectToDB } from "../../../lib/mongodb";
import Board from "../../../models/Board";
import { authOptions } from "../api/auth/[...nextauth]/route";
import BoardCard from "../../features/Dashboard/BoardCard";

async function createDefaultBoard() {
  "use server";
  await connectToDB();
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const board = await Board.create({
    boardName: "Default Board",
    boardDesc: "",
    boardTheme: "bg-linear-to-r from-purple-500 via-indigo-500 to-blue-500",
    collaborators: [],
    owner: session.user.id,
  });

  redirect(`/${board._id}/${board.boardName}`);
}
async function Dashboard() {
  await connectToDB();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const boards = await Board.find({
    $or: [{ owner: session.user.id }, { collaborators: session.user.id }],
  }).lean();

  const safeBoards = boards.map((board) => ({
    ...board,
    _id: board._id.toString(),
    owner: board.owner?.toString(),
    collaborators: board.collaborators?.map((id) => id.toString()),
  }));

  if (boards.length === 0) {
    return (
      <div className="grid place-items-center h-screen">
        <div className="border border-gray-300 h-80 w-120 flex flex-col gap-1">
          <div className="w-full h-50 bg-purple-950/80"></div>
          <div className="text-center">
            <strong>Organize everything</strong>
            <p>
              Put everything in one place and start moving things forward with
              your first board!
            </p>
          </div>
          <form action={createDefaultBoard} className="self-center mt-2 mb-4">
            <button className="w-fit p-2 bg-purple-900/80 text-white rounded-md ">
              Create a board
            </button>
          </form>
        </div>
      </div>
    );
  } else {
    return (
      <div className="h-full">
        <NavBar />
        <h1 className="text-md font-semibold mb-4">Your Boards</h1>
        <div className="grid grid-cols-4 gap-2">
          {safeBoards.map((board) => (
            <BoardCard board={board} key={board._id} />
          ))}
          <form
            action={createDefaultBoard}
            className={`flex flex-col gap-2 h-40 w-40 border border-gray-300 rounded-md text-center font-bold`}
          >
            <div className="h-30 bg-gray-100"></div>
            <button>+ Create new board</button>
          </form>
        </div>
      </div>
    );
  }
}

export default Dashboard;
