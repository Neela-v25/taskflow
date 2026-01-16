import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Card from "../Task/Card";
import { useSelector } from "react-redux";

function SortableCard({ item, listId }) {
  const activeBoard = useSelector(state => state.board.activeBoard)
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item._id,
    data: {
      type: "task",
      task: item,
      listId,
    },
    disabled: !activeBoard?.isOpen
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className={`${isDragging ? 'ring-2 ring-blue-400' : ''}`}
    >
      <Card item={item} />
    </div>
  );
}

export default SortableCard;