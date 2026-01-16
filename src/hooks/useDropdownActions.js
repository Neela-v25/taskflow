"use client";

import { useDispatch, useSelector } from "react-redux";
import { boardActions } from "../store/boardSlice";
import { useUpdateTask } from "./useUpdateTask";
import { useGetListsQuery } from "../store/listApi";
import { useParams } from "next/navigation";
import { useCallback } from "react";

export const useDropdownActions = () => {
  const selectedTask = useSelector((state) => state.board.selectedTask);
  const dispatch = useDispatch();
  const { updateTaskHandler } = useUpdateTask();
  const { boardId } = useParams();
  const { data: lists } = useGetListsQuery(boardId, { skip: !boardId });

  const openSettingsPanel = useCallback(
    (key) => {
      dispatch(boardActions.setDropDownAction(key));
    },
    [dispatch]
  );

  const changeView = useCallback(
    (view) => {
      dispatch(boardActions.setView(view));
    },
    [dispatch]
  );

  const moveTask = useCallback(
    (listItem) => {
      dispatch(
        boardActions.setSelectedTask({
          ...selectedTask,
          listId: {
            _id: listItem._id,
            listName: listItem.listName,
          },
        })
      );
      updateTaskHandler({
        itemKey: "listId",
        itemValue: listItem._id,
        listId: listItem,
      });
    },
    [dispatch, selectedTask, updateTaskHandler]
  );
  return {
    openSettingsPanel,
    changeView,
    moveTask,
    lists
  };
};
