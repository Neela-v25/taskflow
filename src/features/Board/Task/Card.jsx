"use client";

import ScheduleIcon from "@mui/icons-material/Schedule";
import ArchiveIcon from "@mui/icons-material/Archive";
import { format, isToday, isTomorrow, isPast } from "date-fns";
import { useBoardTasks } from "../../../hooks/useBoardTasks";
import { useUpdateTask } from "../../../hooks/useUpdateTask";

const dueDateAnalyser = (date) => {
  if (isToday(date) || isTomorrow(date)) {
    return "bg-red-600";
  } else if (isPast(date)) {
    return "bg-red-300";
  } else {
    return "bg-lime-600";
  }
};

function Card({ item }) {
  const { handleTaskSelect } = useBoardTasks();
  const { updateTaskHandler } = useUpdateTask();

  const onArchiveClick = (e, item) => {
    e.stopPropagation();
    updateTaskHandler({
      itemKey: "archived",
      itemValue: true,
      taskItem: item,
      listId: item.listId,
    });
  };

  return (
    <div
      className="border border-gray-400 rounded-md mb-1 mt-2 p-2 w-11/12 hover:border-blue-600 cursor-grab active:cursor-grabbing flex flex-col transition-all hover:shadow-md"
      onClick={() => handleTaskSelect(item)}
    >
      {item.label && (
        <div className={`w-4/12 rounded-xl ${item.label} h-2`}></div>
      )}
      <span className="flex w-full justify-between items-center">
        {item.taskName}
        <ArchiveIcon
          fontSize="small"
          onClick={(e) => onArchiveClick(e, item)}
          className="hover:text-red-500 transition-colors"
        />
      </span>

      {item.dueDate && (
        <div
          className={`rounded-sm shadow-md shadow-gray-300 p-1 h-6 w-fit text-xs text-white ${dueDateAnalyser(
            item.dueDate
          )} flex items-center gap-1 mt-1`}
        >
          <ScheduleIcon fontSize="small" />
          {format(item.dueDate, "MMM dd")}
        </div>
      )}

      <div className="flex gap-3">
        {item.checkList && item.checkList.length > 0 && (
          <div className="mt-1 text-xs text-gray-600">
            ☑️ {item.checkList.filter((c) => c.checked).length}/
            {item.checkList.length}
          </div>
        )}

        {/* Optional: Show comments count */}
        {item.commentsCount > 0 && (
          <div className="mt-1 text-xs text-gray-500">
            💬 {item.commentsCount}
          </div>
        )}
      </div>
    </div>
  );
}

export default Card;
