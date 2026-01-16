"use client";

import MenuCard from "../../../components/MenuCard";
import { useUpdateTask } from "../../../hooks/useUpdateTask";
import { useParams } from "next/navigation";
import {
  useDeleteTaskMutation,
  useGetAllTasksByBoardIdQuery,
} from "../../../store/taskApi";
import { useSession } from "next-auth/react";

export default function ArchivedItemsMenu() {
  const { boardId } = useParams();
  const { updateTaskHandler } = useUpdateTask();
  const { data: allTasks } = useGetAllTasksByBoardIdQuery(boardId);
  const [deleteTask] = useDeleteTaskMutation();
  const archivedItems = allTasks
    ?.filter((item) => item.archived)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  const { data: session } = useSession();

  return (
    <MenuCard cardTitle="Archived Items">
      <div className="flex flex-col gap-6 overflow-auto h-10/12">
        <ul className="m-2">
          {archivedItems?.length > 0 ? (
            archivedItems.map((item) => (
              <div className="mt-2 flex flex-col gap-2" key={item._id}>
                <li className="rounded-md shadow-md p-1">{item.taskName}</li>
                <div className="flex gap-2 *:rounded-sm *:cursor-pointer *:text-sm *:hover:text-blue-400 *:p-1">
                  <button
                    onClick={() =>
                      updateTaskHandler({
                        itemKey: "archived",
                        itemValue: false,
                        taskItem: item,
                        listId: item.listId,
                      })
                    }
                  >
                    Unarchive
                  </button>
                  <button
                    onClick={() =>
                      deleteTask({
                        boardId,
                        taskId: item._id,
                        logMessage: `deleted card - ${item.taskName}`,
                        updatedBy: session?.user?.id,
                      })
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div>No archived items</div>
          )}
        </ul>
      </div>
    </MenuCard>
  );
}
