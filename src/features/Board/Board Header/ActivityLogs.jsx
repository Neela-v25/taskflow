/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import CircularProgress from "@mui/material/CircularProgress";
import MenuCard from "../../../components/MenuCard";
import { useLazyGetAllLogsQuery } from "../../../store/boardApi";
import { formatLogTime } from "../../../utils/timeUtil";
import { useEffect, useState } from "react";
import { Button } from "@mui/material";

export const generateLogMessage = (metadata, action, entityType) => {
  const { entityName, ...rest } = metadata;

  const entityText = (
    <span className="font-semibold text-blue-500">{entityName}</span>
  );

  // CREATE
  if (action === "CREATE") {
    return (
      <>
        created a {entityType} - {entityText}
      </>
    );
  }

  // UPDATED
  if (action === "UPDATED") {
    if (Object.entries(rest).length === 0) {
      return (
        <>
          modified the title of {entityType} to {entityText}
        </>
      );
    }
    for (const [key, value] of Object.entries(rest)) {
      switch (key) {
        case "dueDate":
          return (
            <>
              changed the due date to {value} on {entityText}
            </>
          );
        case "label":
          return value ? (
            <>added label on {entityText}</>
          ) : (
            <>removed label on {entityText}</>
          );
        case "checkList":
          return value.length > 0 ? (
            <>added checklist to {entityText}</>
          ) : (
            <>removed checklist from {entityText}</>
          );
        case "taskDesc":
          return <>added description to {entityText}</>;
        case "archived":
          return value ? (
            <>archived the card {entityText}</>
          ) : (
            <>unarchived the card {entityText}</>
          );
        case "listId":
          return (
            <>
              moved the card {entityText} to list {value.listName}
            </>
          );
        case "listName":
          return (
            <>
              modified the title of {entityType} to {entityText}
            </>
          );
        case "listTheme":
          return value ? (
            <>added theme on {entityText}</>
          ) : (
            <>removed theme on {entityText}</>
          );
      }
    }
  }

  // DELETED
  if (action === "DELETED") {
    return (
      <>
        deleted {entityType} - {entityText}
      </>
    );
  }

  return null;
};

function ActivityLogs({ boardId }) {
  const [fetchLogs, { isLoading }] = useLazyGetAllLogsQuery();
  const LIMIT = 10;
  const [logs, setLogs] = useState([]);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = async () => {
    const res = await fetchLogs({ boardId, limit: LIMIT, skip }).unwrap();
    if (res.length < LIMIT) {
      setHasMore(false);
    }

    setLogs((prev) => [...prev, ...res]);
    setSkip((prev) => prev + LIMIT);
  };

  useEffect(() => {
    if (!boardId) return;

    const initializeLogs = async () => {
      setLogs([]);
      setSkip(0);
      setHasMore(true);
      const res = await fetchLogs({ boardId, limit: LIMIT, skip: 0 }).unwrap();
      setLogs(res);
      setSkip(LIMIT);
      if (res.length < LIMIT) setHasMore(false);
    };

    initializeLogs();
  }, [boardId]);

  return (
    <MenuCard cardTitle="Activity logs">
      <ul>
        {logs?.map((item) => {
          return (
            <li key={item._id} className="ml-2 mb-2 flex flex-col">
              <div className="flex items-center gap-1">
                <div className="w-6 h-6 rounded-full p-1 bg-blue-300 flex items-center justify-center text-xs ">
                  {item?.userId?.name.charAt(0).toUpperCase()}
                </div>
                <span className="">
                  {item?.userId?.name}{" "}
                  {generateLogMessage(
                    item?.metadata,
                    item?.action,
                    item?.entityType
                  )}
                </span>
              </div>
              <span className="text-sm font-semibold ml-6">
                {formatLogTime(item.createdAt)}
              </span>
            </li>
          );
        })}
      </ul>
      {isLoading && <CircularProgress size={28} />}
      {hasMore && !isLoading && (
        <Button
          variant="contained"
          sx={{ marginLeft: "90px" }}
          onClick={loadMore}
        >
          Load More
        </Button>
      )}
    </MenuCard>
  );
}

export default ActivityLogs;
