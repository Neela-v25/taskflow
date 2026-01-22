"use client";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { boardActions } from "../../store/boardSlice";
import TableView from "../Views/TableView";
import CalendarView from "../Views/CalendarView";
import BoardHeader from "../Board/Board Header/BoardHeader";
import { useGetBoardDataQuery } from "../../store/boardApi";
import { useBoardTasks } from "../../hooks/useBoardTasks";
import { useGetListsQuery } from "../../store/listApi";
import { useSession } from "next-auth/react";
import ListWrapper from "./List/ListWrapper";
import ClosedBoardBanner from "./ClosedBoardBanner";

function ActiveBoard() {
  const { view, activeBoard, filterOptions, taskData } = useSelector(
    (state) => state.board,
  );
  const { data: session } = useSession();
  const dispatch = useDispatch();
  const { boardId } = useParams();

  const { handleTaskSelect, onUpdateBoard } = useBoardTasks();
  const { data: boardData } = useGetBoardDataQuery(boardId, {
    skip: !boardId,
  });
  const { data: allLists } = useGetListsQuery(boardId, {
    skip: !boardId,
  });

  const isOwner = useMemo(
    () => session?.user?.id === activeBoard?.owner,
    [session?.user?.id, activeBoard?.owner],
  );

  const sortedLists = useMemo(() => {
    return [...(allLists ?? [])].sort((a, b) => a.position - b.position);
  }, [allLists]);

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
      dispatch(boardActions.setAllTasks(allTasks));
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

  return (
    <>
      {activeBoard && !activeBoard.isOpen && (
        <ClosedBoardBanner
          boardId={boardId}
          isOwner={isOwner}
          onUpdateBoard={onUpdateBoard}
        />
      )}
      <div
        className={`w-full h-full ${
          activeBoard?.boardTheme || "bg-white"
        } flex flex-col gap-2 shadow-2md shadow-neutral-500`}
      >
        <BoardHeader activeBoard={activeBoard} />
        {view === "board" && <ListWrapper lists={sortedLists || []} />}
        {view === "table" && (
          <TableView
            allTasks={taskData || []}
            handleTaskSelect={handleTaskSelect}
            filterOptions={filterOptions}
          />
        )}
        {view === "calendar" && <CalendarView allTasks={taskData || []} />}
      </div>
    </>
  );
}

export default ActiveBoard;
