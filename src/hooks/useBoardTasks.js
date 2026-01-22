"use client";

import { useDispatch } from "react-redux";
import { boardActions } from "../store/boardSlice";
import { useCreateTaskMutation } from "../store/taskApi";
import { useUpdateBoardMutation } from "../store/boardApi";

export const useBoardTasks = () => {
  const dispatch = useDispatch();
  const [createTask, { isLoading: taskCreating}] = useCreateTaskMutation();
  const [updateBoard, { isLoading: boardUpdateLoading }] = useUpdateBoardMutation();

  const handleTaskSelect = (item) => {
    dispatch(boardActions.setSelectedTask(item));
    dispatch(boardActions.openDialog("task"));
  };

  const addTask = async (item) => {
    await createTask({
      boardId: item.boardId,
      listId: item.listId,
      taskData: item,
    });
  };

  const setDropDownAction = (action) => {
    dispatch(boardActions.setDropDownAction(action));
  };

  const onUpdateBoard = async (boardId, updatedBoard) => {
    await updateBoard({ boardId, updatedBoard });
  };

  return {
    handleTaskSelect,
    addTask,
    setDropDownAction,
    onUpdateBoard,
    boardUpdateLoading,
    taskCreating,
  };
};
