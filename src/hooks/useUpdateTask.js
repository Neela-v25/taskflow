"use client";

import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { useUpdateTaskMutation } from "../store/taskApi";
import { useSelector } from "react-redux";

export const useUpdateTask = () => {
  const [updateTask] = useUpdateTaskMutation();
  const { data: session } = useSession();
  const { boardId } = useParams();
  const selectedTask = useSelector(state => state.board.selectedTask)

  const updateTaskHandler = async ({itemKey, itemValue, taskItem, listId}) => {
    try {
      await updateTask({
        boardId,
        listId,
        taskId: selectedTask?._id || taskItem._id,
        updatedBy: session?.user?.id,
        updatedTask: {
            [itemKey]: itemValue
        }
      });
    } catch (err) {
        console.log("Error in updating the task: ", err);
    }
  };

  return { updateTaskHandler }
};
