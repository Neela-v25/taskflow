"use client"

import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { boardActions } from "../../store/boardSlice";

function BoardCard({ board }) {
  const router = useRouter();
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(boardActions.setLoadingBoard(true));
    router.push(`/${board._id}/${board.boardName}`);
  };
  return (
    <div
      onClick={handleClick}
      className={`flex flex-col gap-2 h-40 w-40 border border-gray-300 rounded-md text-center cursor-pointer`}
    >
      <div className={`h-30 ${board.boardTheme}`}></div>
      <strong>{board.boardName}</strong>
    </div>
  );
}

export default BoardCard;
