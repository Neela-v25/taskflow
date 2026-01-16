/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { boardActions } from "../../store/boardSlice";
import TableView from "../Views/TableView";
import CalendarView from "../Views/CalendarView";
import BoardHeader from "../Board/Board Header/BoardHeader";
import DraggableList from "../Board/List/DraggableList";
import BoardSkeleton from "./BoardSkeleton";
import { useGetBoardDataQuery } from "../../store/boardApi";
import { useBoardTasks } from "../../hooks/useBoardTasks";
import { useGetListsQuery } from "../../store/listApi";

function ActiveBoard() {
  const view = useSelector((state) => state.board.view);
  const activeBoard = useSelector((state) => state.board.activeBoard);
  const filterOptions = useSelector((state) => state.board.filterOptions);
  const loadingBoard = useSelector((state) => state.board.loadingBoard);
  const dispatch = useDispatch();
  const { boardId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [lists, setLists] = useState([]);

  const { handleTaskSelect, onUpdateBoard } = useBoardTasks();
  const { data: boardData } = useGetBoardDataQuery(boardId, {
    skip: !boardId,
  });
  const { data: allLists } = useGetListsQuery(boardId, {
    skip: !boardId,
  });

  useEffect(() => {
    if (boardId && boardData) {
      dispatch(boardActions.setActiveBoard(boardData?.board));
      dispatch(boardActions.setLoadingBoard(false));
    }
  }, [boardData, boardId, dispatch]);

  useEffect(() => {
    let allTasks = [];
    if (boardData) {
      allTasks = boardData.lists?.flatMap((item) => item.tasks);
    }
    if (allTasks) {
      console.log("All takssLLL ::: ", allTasks);
      setTasks(allTasks);
      const temp = allTasks
        .filter((item) => item.label)
        .map((item) => item.label);
      const taskLabels = [...new Set(temp)].map((item) => {
        return {
          checked: false,
          value: item,
        };
      });
      if (taskLabels.length > 0) {
        dispatch(boardActions.setFilterOptions(taskLabels));
      }
    }
  }, [boardData, dispatch]);

  useEffect(() => {
    if (allLists) {
      setLists(allLists);
    }
  }, [allLists]);

  return (
    <>
      {!activeBoard?.isOpen && (
        <div className="text-center bg-gray-300 w-full p-1">
          This board is closed. Reopen the board to make changes.{" "}
          <span
            className="underline cursor-pointer"
            onClick={() => onUpdateBoard(boardId, { isOpen: true })}
          >
            Reopen board
          </span>
        </div>
      )}

      <div
        className={`w-full h-full ${
          activeBoard?.boardTheme || "bg-white"
        } flex flex-col gap-2 shadow-2md shadow-neutral-500`}
      >
        {loadingBoard ? (
          <BoardSkeleton />
        ) : (
          <>
            <BoardHeader activeBoard={activeBoard} />
            {view === "board" && (
              <DraggableList
                lists={[...lists].sort((a, b) => a.position - b.position) || []}
              />
            )}
            {view === "table" && (
              <TableView
                allTasks={tasks || []}
                handleTaskSelect={handleTaskSelect}
                filterOptions={filterOptions}
              />
            )}
            {view === "calendar" && <CalendarView allTasks={tasks || []} />}
          </>
        )}
      </div>
    </>
  );
}

export default ActiveBoard;
