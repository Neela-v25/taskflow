"use client";

import { useDispatch } from "react-redux";
import { boardActions } from "../../store/boardSlice";
import { useGetAllBoardsQuery } from "../../store/boardApi";
import Link from "next/link";

function SwitchModal() {
  const {
    data: boards,
    error,
    isLoading,
  } = useGetAllBoardsQuery();
  const dispatch = useDispatch();

  const handleSelectBoard = () => {
    dispatch(boardActions.closeDialog());
    dispatch(boardActions.setLoadingBoard(true))
  };
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading boards</p>;
  if (!boards) return <p>No boards found</p>;
  return (
    <div className="grid grid-cols-3">
      {boards?.map((item) => (
        <Link href={`/${item._id}/${item.boardName}`} key={item._id}>
          <div
            className={`h-35 w-35 ${item.boardTheme} rounded-xl shadow-md flex items-center cursor-pointer mb-10`}
            onClick={() => handleSelectBoard(item._id)}
          >
            <div className="text-wrap text-sm font-medium mt-auto w-full bg-white p-2 text-center h-15">
              {item.boardName}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default SwitchModal;
