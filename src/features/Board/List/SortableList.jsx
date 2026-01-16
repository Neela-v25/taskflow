import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useSelector } from "react-redux";

function SortableList({ list, children }) {
  const activeBoard = useSelector(state => state.board.activeBoard)
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: list._id,
    data: {
      type: "list",
      list,
    },
    disabled: !activeBoard?.isOpen
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    cursor: isDragging ? "grabbing" : "grab",
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className={`${isDragging ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
    >
      {children}
    </div>
  );
}

export default SortableList;
