"use client";

import MenuCard from "../../../components/MenuCard";
import { useUpdateTask } from "../../../hooks/useUpdateTask";
import { useParams } from "next/navigation";
import { useDeleteTaskMutation } from "../../../store/taskApi";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import SmallLoader from "../../../components/SmallLoader";

export default function ArchivedItemsMenu() {
  const { boardId } = useParams();
  const { updateTaskHandler } = useUpdateTask();
  const allTasks = useSelector((state) => state.board.allTasks);
  const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation();
  const archivedItems = allTasks
    ?.filter((item) => item.archived)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  const { data: session } = useSession();

  return (
    <MenuCard cardTitle="Archived Items">
      <div className="flex flex-col gap-6 overflow-auto h-10/12 z-999">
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
                    disabled={isDeleting}
                    onClick={() =>
                      deleteTask({
                        boardId,
                        taskId: item._id,
                        listId: item.listId._id,
                        logMessage: `deleted card - ${item.taskName}`,
                        updatedBy: session?.user?.id,
                      })
                    }
                  >
                    Delete
                  </button>
                </div>
                {isDeleting && <SmallLoader />}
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
