"use client";

import Divider from "@mui/material/Divider";
import { useState } from "react";
import { useParams } from "next/navigation";
import { useGetCommentsQuery } from "../../../store/taskApi";
import { useDebounce } from "../../../hooks/useDebounce";

import ActivitySection from "./ActivitySection";
import TaskModalSections from "./TaskModalSections";
import { useUpdateTask } from "../../../hooks/useUpdateTask";
import { useSelector } from "react-redux";

function TaskModal({ selectedTask }) {
  const [taskName, setTaskName] = useState(selectedTask.taskName);
  const activeBoard = useSelector((state) => state.board.activeBoard);

  const { boardId } = useParams();
  const { updateTaskHandler } = useUpdateTask();
  const { data: comments, isLoading: commentsLoading } = useGetCommentsQuery({
    boardId,
    taskId: selectedTask._id,
  });

  const debouncedUpdate = useDebounce((itemKey, itemValue) => {
    updateTaskHandler({ itemKey, itemValue, listId: selectedTask.listId._id });
  }, 500);

  const updateInput = (itemKey, itemValue, setterFunc) => {
    if (setterFunc) setterFunc(itemValue);
    debouncedUpdate(itemKey, itemValue);
  };

  return (
    <div className="flex h-full items-start w-full">
      <div className="max-h-[calc(100vh-250px)] flex-1 w-full overflow-y-auto">
        <input
          type="text"
          value={taskName}
          onChange={(e) => updateInput("taskName", e.target.value, setTaskName)}
          className="rounded p-1 outline-blue-400 mb-2 text-xl focus:border-2 font-bold"
          disabled={!activeBoard?.isOpen}
        />
        {activeBoard?.isOpen && (
          <TaskModalSections
            updateInput={updateInput}
            selectedTask={selectedTask}
            comments={comments}
          />
        )}
      </div>
      <Divider orientation="vertical" flexItem={true} />
      <ActivitySection
        boardId={boardId}
        entityId={selectedTask._id}
        comments={comments}
        commentsLoading={commentsLoading}
      />
    </div>
  );
}

export default TaskModal;
