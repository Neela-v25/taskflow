import ScheduleIcon from "@mui/icons-material/Schedule";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { format, isToday, isTomorrow, isPast } from "date-fns";

const dueDateAnalyser = (date) => {
  if (isToday(date) || isTomorrow(date)) return "bg-red-600";
  if (isPast(date)) return "bg-red-300";
  return "bg-lime-600";
};

function TaskDragOverlay({ task }) {
  if (!task) return null;

  return (
    <div className="border-2 border-blue-600 bg-white rounded-lg p-3 shadow-2xl flex flex-col gap-2 min-w-[200px] max-w-[250px] rotate-2 scale-110 transition-transform">
      {/* Drag indicator */}
      <div className="flex items-center justify-between">
        <DragIndicatorIcon className="text-blue-600" fontSize="small" />
        <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full animate-pulse">
          Dragging
        </span>
      </div>

      {/* Label */}
      {task.label && (
        <div className={`w-5/12 rounded-xl ${task.label} h-3`}></div>
      )}

      {/* Task name */}
      <div className="font-medium text-sm line-clamp-2">{task.taskName}</div>

      {/* Task description preview */}
      {task.taskDesc && (
        <div className="text-xs text-gray-500 line-clamp-2">{task.taskDesc}</div>
      )}

      {/* Due date */}
      {task.dueDate && (
        <div
          className={`rounded-sm shadow-md shadow-gray-300 p-1.5 h-7 w-fit text-xs text-white ${dueDateAnalyser(
            task.dueDate
          )} flex items-center gap-1`}
        >
          <ScheduleIcon fontSize="small" />
          {format(task.dueDate, "MMM dd")}
        </div>
      )}

      {/* Checklist progress */}
      {task.checkList && task.checkList.length > 0 && (
        <div className="flex items-center gap-2 text-xs">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{
                width: `${
                  (task.checkList.filter((item) => item.completed).length /
                    task.checkList.length) *
                  100
                }%`,
              }}
            ></div>
          </div>
          <span className="text-gray-600">
            {task.checkList.filter((item) => item.completed).length}/
            {task.checkList.length}
          </span>
        </div>
      )}

      {/* Comments count */}
      {task.commentsCount > 0 && (
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
              clipRule="evenodd"
            />
          </svg>
          {task.commentsCount}
        </div>
      )}
    </div>
  );
}

export default TaskDragOverlay;

