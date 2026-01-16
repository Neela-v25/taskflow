import DragIndicatorIcon from "@mui/icons-material/DragIndicator";

function ListDragOverlay({ list }) {
  if (!list) return null;

  return (
    <div className="bg-white rounded-xl min-w-[190px] shadow-2xl border-2 border-blue-500 p-3 flex flex-col text-black rotate-3 scale-105 transition-transform">
      {/* Header with drag indicator */}
      <div className="flex items-center justify-between shrink-0 bg-green-200 text-center p-2 rounded-md">
        <div className="flex items-center gap-2">
          <DragIndicatorIcon className="text-gray-600" fontSize="small" />
          <strong>{list.listName}</strong>
        </div>
        <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full">
          Moving...
        </span>
      </div>

      {/* Preview of tasks */}
      <div className="mt-2 space-y-1 opacity-60">
        {list.tasks?.slice(0, 3).map((task, index) => (
          <div
            key={task._id || index}
            className="border border-gray-300 rounded-md p-2 bg-gray-50 text-xs"
          >
            {task.taskName}
          </div>
        ))}
        {list.tasks?.length > 3 && (
          <div className="text-xs text-gray-500 text-center">
            +{list.tasks.length - 3} more tasks
          </div>
        )}
      </div>
    </div>
  );
}

export default ListDragOverlay;
