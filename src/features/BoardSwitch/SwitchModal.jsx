"use client";

import { useDispatch } from "react-redux";
import SmallLoader from "../../components/SmallLoader";
import { boardActions } from "../../store/boardSlice";
import { useGetAllBoardsQuery } from "../../store/boardApi";
import Link from "next/link";
import { useSession } from "next-auth/react";
import Divider from "@mui/material/Divider";

const BoardCard = ({ board }) => {
  const dispatch = useDispatch();

  const handleSelectBoard = () => {
    dispatch(boardActions.closeDialog());
    dispatch(boardActions.setLoadingBoard(true));
  };
  return (
    <Link href={`/${board._id}/${board.boardName}`}>
      <div
        className={`h-35 w-35 ${board.boardTheme} rounded-xl shadow-md flex items-center cursor-pointer mb-10`}
        onClick={() => handleSelectBoard(board._id)}
      >
        <div className="text-wrap text-sm font-medium mt-auto w-full bg-white p-2 text-center h-15">
          {board.boardName}
        </div>
      </div>
    </Link>
  );
};

function SwitchModal() {
  const { data: boards, error, isLoading } = useGetAllBoardsQuery();
  const { data: session } = useSession();
  if (isLoading) return <SmallLoader />;
  if (error) return <p>Error loading boards</p>;
  if (!boards) return <p>No boards found</p>;

  const sharedBoards = boards?.filter(
    (item) => item.owner !== session?.user?.id,
  );
  const ownBoards = boards?.filter((item) => item.owner === session?.user?.id);

  return (
    <>
      <strong>Your boards</strong>
      <div className="grid grid-cols-3">
        {ownBoards?.map((board) => (
          <BoardCard board={board} key={board._id} />
        ))}
      </div>
      {sharedBoards.length > 0 && (
        <>
          <Divider /> 
          <strong>Boards shared with you</strong>
        </>
      )}
      <div className="grid grid-cols-3">
        {sharedBoards?.map((board) => (
          <BoardCard board={board} key={board._id} />
        ))}
      </div>
    </>
  );
}

export default SwitchModal;
