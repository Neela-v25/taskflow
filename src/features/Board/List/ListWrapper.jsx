"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { useBoardTasks } from "../../../hooks/useBoardTasks";
//import Card from "../Task/Card";
import ListHeader from "./ListHeader/ListHeader";
import { getTasks } from "../../../utils/taskUtils";
import { useSession } from "next-auth/react";
import NewListWrapper from "./NewListWrapper";
import { useDndKit } from "../../../hooks/useTaskDnd";
import SortableList from "./SortableList";
import SortableCard from "./SortableCard";
import ListDragOverlay from "./ListDragOverlay";
import TaskDragOverlay from "../Task/TaskDragOverlay";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

function ListWrapper({ lists }) {
  const [openInputIndex, setopenInputIndex] = useState("");
  const [taskName, setTaskName] = useState(["", "", ""]);
  const filterOptions = useSelector((state) => state.board.filterOptions);
  const activeBoard = useSelector((state) => state.board.activeBoard);
  const { addTask, taskCreating } = useBoardTasks();
  const { data: session } = useSession();

  const { activeId, activeType, handleDragStart, handleDragEnd, getTaskById } =
    useDndKit({
      lists,
      filterOptions,
      activeBoard,
      getTasks,
    });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const onInputChange = (e, index) => {
    let temp = [...taskName];
    temp[index] = e.target.value;
    setTaskName(temp);
  };

  const addCard = (e, listId) => {
    if (e.target.tagName === "BUTTON" && e.target.id === "open") {
      setopenInputIndex(listId);
      return;
    }
    const isEnter = e.key === "Enter";
    const isAddClick = e.target.id === "add";
    if (isEnter || isAddClick) {
      const value = taskName[listId]?.trim();
      if (value) {
        addTask({
          taskName: value,
          listId,
          boardId: activeBoard?._id,
          createdBy: session?.user?.id,
        });
      }
      if(!taskCreating){
        setTaskName([]);
        setopenInputIndex("");
      }
    }
  };

  // Get active list for overlay
  const getActiveList = () => {
    return lists.find((list) => list._id === activeId);
  };

  // Get active task for overlay
  const getActiveTask = () => {
    return getTaskById(activeId);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex flex-1 max-h-[calc(100vh-250px)] overflow-x-auto gap-4 items-start">
        <SortableContext
          items={lists.map((l) => l._id)}
          strategy={horizontalListSortingStrategy}
        >
          {lists.map((list) => {
            const tasks = getTasks(
              list.tasks || [],
              list.listName,
              filterOptions
            ).sort((a, b) => a.order - b.order);

            return (
              <SortableList key={list._id} list={list}>
                <div
                  key={list._id}
                  className="bg-white rounded-xl min-w-[190px] p-3 flex flex-col text-black max-h-[calc(100vh-250px)]"
                >
                  <ListHeader list={list} />
                  <div className="flex-1 overflow-y-auto min-h-50px mt-2">
                    <SortableContext
                      items={tasks.map((t) => t._id)}
                      strategy={verticalListSortingStrategy}
                    >
                      {tasks.map((item) => (
                        <SortableCard
                          key={item._id}
                          item={item}
                          listId={list._id}
                        />
                      ))}
                    </SortableContext>

                    {openInputIndex === list._id && (
                      <div>
                        <input
                          type="text"
                          className="border border-gray-400 rounded-md mb-6 mt-2 p-2 w-11/12"
                          value={taskName[list._id] ?? ""}
                          onChange={(e) => onInputChange(e, list._id)}
                          onKeyDown={(e) => addCard(e, list._id)}
                          onBlur={(e) => {
                            if (e.relatedTarget && e.relatedTarget.id === "add")
                              return;
                            setopenInputIndex("");
                            setTaskName([]);
                          }}
                          autoFocus
                        />
                      </div>
                    )}
                  </div>
                  {activeBoard?.isOpen && (
                    <button
                      id={openInputIndex === list._id ? "add" : "open"}
                      className={`${
                        openInputIndex === list._id
                          ? "w-6/12 bg-blue-300 text-center"
                          : "w-11/12 hover:bg-gray-300 text-left"
                      }
              rounded-md p-1.5 mt-auto shrink-0`}
                      onClick={(e) => addCard(e, list._id)}
                    >
                      {openInputIndex === list._id ? "Add Card" : "+  Add Card"}
                    </button>
                  )}
                </div>
              </SortableList>
            );
          })}
        </SortableContext>
        {activeBoard?.isOpen && <NewListWrapper />}
      </div>
      <DragOverlay
        dropAnimation={{
          duration: 200,
          easing: "cubic-bezier(0.18, 0.67, 0.6, 1.22)",
        }}
      >
        {activeId ? (
          activeType === "list" ? (
            <ListDragOverlay list={getActiveList()} />
          ) : (
            <TaskDragOverlay task={getActiveTask()} />
          )
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default ListWrapper;
