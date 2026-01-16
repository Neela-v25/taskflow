/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import CircularProgress from "@mui/material/CircularProgress";
import { useGetAllLogsQuery } from "../../../store/boardApi";
import { generateLogMessage } from "../Board Header/ActivityLogs";
import { formatLogTime } from "../../../utils/timeUtil";
import CommentsSection from "./CommentsSection";
import CommentsWrapper from "./CommentsWrapper";

export default function ActivitySection({
  boardId,
  entityId,
  comments,
  commentsLoading,
}) {
  const {
    data: logs,
    error,
    isLoading,
  } = useGetAllLogsQuery({ boardId, entityId });

  return (
    <div
      className={`flex flex-col flex-1 ml-5 ${
        !isLoading && "overflow-y-auto"
      } max-h-[calc(100vh-250px)]`}
    >
      <p className="text-xl font-bold mb-5">Comments and Activity</p>
      <CommentsSection boardId={boardId} taskId={entityId} />
      {comments?.map((comment) => (
        <CommentsWrapper key={comment._id} comment={comment} />
      ))}
      {isLoading || commentsLoading ? (
        <CircularProgress size={28} sx={{ alignSelf: "center" }} />
      ) : (
        logs?.map((item) => (
          <li key={item._id} className="flex flex-col">
            <div className="flex items-center gap-1">
              <div className="w-6 h-6 rounded-full p-1 bg-blue-300 flex items-center justify-center text-xs ">
                {item.userId.name.charAt(0).toUpperCase()}
              </div>
              <span className="">
                {item.userId.name}{" "}
                {generateLogMessage(item?.metadata, item?.action)}
              </span>
            </div>
            <span className="text-sm font-semibold italic ml-7">
              {formatLogTime(item.createdAt)}
            </span>
          </li>
        ))
      )}
    </div>
  );
}
