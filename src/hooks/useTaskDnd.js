import { useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import { useReorderTaskMutation } from "../store/taskApi";
import { useReorderListMutation } from "../store/listApi";

export const useDndKit = ({ lists, filterOptions, activeBoard, getTasks }) => {
  const [activeId, setActiveId] = useState(null);
  const [activeType, setActiveType] = useState(null);

  const [reorderList] = useReorderListMutation();
  const [reorderTask] = useReorderTaskMutation();

  const handleDragStart = (event) => {
    const { active } = event;
    setActiveId(active.id);
    setActiveType(active.data.current?.type);
    console.log("Drag started:", {
      id: active.id,
      type: active.data.current?.type,
    });
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    console.log("Drag ended:", {
      activeId: active.id,
      overId: over?.id,
      activeType: active.data.current?.type,
      overType: over?.data.current?.type,
    });

    setActiveId(null);
    setActiveType(null);

    if (!over || active.id === over.id) {
      console.log("Drag cancelled or dropped on same position");
      return;
    }

    const activeType = active.data.current?.type;

    // ===== DRAGGING LISTS =====
    if (activeType === "list") {
      return await handleListReorder(active.id, over.id);
    }

    // ===== DRAGGING TASKS =====
    if (activeType === "task") {
      return await handleTaskReorder(active, over);
    }
  };

  const handleListReorder = async (draggedId, targetId) => {
    const oldIndex = lists.findIndex((l) => l._id === draggedId);
    const newIndex = lists.findIndex((l) => l._id === targetId);

    const reorderedLists = arrayMove(lists, oldIndex, newIndex);
    const newPosition = calculateListPosition(reorderedLists, newIndex);

    console.log("Reordering list:", { draggedId, targetId, newPosition });

    try {
      const response = await reorderList({
        boardId: activeBoard._id,
        updatedList: {
          listId: draggedId,
          position: newPosition
        }
      })
      return { success: response.ok };
    } catch (error) {
      console.error("Failed to reorder lists:", error);
      return { success: false, error };
    }
  };

  const handleTaskReorder = async (active, over) => {
    const activeListId = active.data.current?.listId;
    const overType = over.data.current?.type;
    const overListId =
      overType === "list" ? over.id : over.data.current?.listId;

    const draggedTaskId = active.id;

    console.log("Task reorder details:", {
      draggedTaskId,
      activeListId,
      overListId,
      overType,
      movingToNewList: activeListId !== overListId,
    });

    // Moving within same list
    if (activeListId === overListId) {
      return await handleTaskReorderSameList(
        draggedTaskId,
        over.id,
        activeListId
      );
    }

    // Moving to different list
    return await handleTaskMoveToNewList(
      draggedTaskId,
      activeListId,
      overListId,
      over.id,
      overType
    );
  };

  const handleTaskReorderSameList = async (draggedId, targetId, listId) => {
    const list = lists.find((l) => l._id === listId);

    if (!list) {
      console.error("List not found:", listId);
      return { success: false };
    }

    const tasks = getTasks(list.tasks || [], list.listName, filterOptions).sort(
      (a, b) => a.order - b.order
    );

    console.log(
      "Tasks in list before reorder:",
      tasks.map((t) => ({ id: t._id, order: t.order, name: t.taskName }))
    );

    const oldIndex = tasks.findIndex((t) => t._id === draggedId);
    const newIndex = tasks.findIndex((t) => t._id === targetId);

    if (oldIndex === -1 || newIndex === -1) {
      console.error("Task not found:", {
        draggedId,
        targetId,
        oldIndex,
        newIndex,
      });
      return { success: false };
    }

    const reorderedTasks = arrayMove(tasks, oldIndex, newIndex);
    const newOrder = calculateTaskOrder(reorderedTasks, newIndex);

    console.log("Reordering task within same list:", {
      draggedId,
      targetId,
      listId,
      oldIndex,
      newIndex,
      oldOrder: tasks[oldIndex].order,
      newOrder,
    });

    try {
      // const url = `/api/boards/${activeBoard._id}/lists/${listId}/tasks/reorder`;
      // const body = {
      //   taskId: draggedId,
      //   order: newOrder,
      // };

      // console.log("API Call:", { url, body });

      // const response = await fetch(url, {
      //   method: "PUT",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(body),
      // });

      const response = await reorderTask({
        boardId: activeBoard._id,
        listId,
        updatedTask: {
          taskId: draggedId,
          order: newOrder
        }
      })

      // const data = await response.json();
      console.log("Task reorder response:", response);

      return { success: response.ok };
    } catch (error) {
      console.error("Failed to reorder tasks:", error);
      return { success: false, error };
    }
  };

  const handleTaskMoveToNewList = async (
    taskId,
    sourceListId,
    newListId,
    targetTaskId,
    overType
  ) => {
    const targetList = lists.find((l) => l._id === newListId);

    if (!targetList) {
      console.error("Target list not found:", newListId);
      return { success: false };
    }

    const targetTasks = getTasks(
      targetList.tasks || [],
      targetList.listName,
      filterOptions
    ).sort((a, b) => a.order - b.order);

    let newOrder;

    if (overType === "list" || !targetTaskId) {
      // Drop on empty list or list container - add to end
      newOrder =
        targetTasks.length > 0
          ? targetTasks[targetTasks.length - 1].order + 1000
          : 1000;
    } else {
      // Drop on specific task - insert at that position
      const targetIndex = targetTasks.findIndex((t) => t._id === targetTaskId);
      newOrder = calculateTaskOrder(targetTasks, targetIndex);
    }

    console.log("Moving task to new list:", {
      taskId,
      sourceListId,
      newListId,
      newOrder,
      targetTaskId,
      overType,
      targetTasksCount: targetTasks.length,
    });

    try {
      // IMPORTANT: Use the SOURCE list ID in the URL, but pass newListId in body
      // const url = `/api/boards/${activeBoard._id}/lists/${sourceListId}/tasks/reorder`;
      // const body = {
      //   taskId,
      //   order: newOrder,
      //   newListId, // Pass the new list ID
      // };

      // console.log("API Call (move to new list):", { url, body });

      // const response = await fetch(url, {
      //   method: "PUT",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(body),
      // });

      // const data = await response.json();
      // console.log("Task move response:", data);

      const response = await reorderTask({
        boardId: activeBoard._id,
        listId: sourceListId,
        updatedTask: {
          order: newOrder,
          newListId,
          taskId,
        }
      })
      console.log("Task move response:", response);
      return { success: response.ok };
    } catch (error) {
      console.error("Failed to move task:", error);
      return { success: false, error };
    }
  };

  const calculateListPosition = (reorderedLists, targetIndex) => {
    const prevList = reorderedLists[targetIndex - 1];
    const nextList = reorderedLists[targetIndex + 1];

    if (!prevList) {
      return nextList ? nextList.position / 2 : 1000;
    }
    if (!nextList) {
      return prevList.position + 1000;
    }
    return (prevList.position + nextList.position) / 2;
  };

  const calculateTaskOrder = (tasks, targetIndex) => {
    const prevTask = tasks[targetIndex - 1];
    const nextTask = tasks[targetIndex + 1];

    if (!prevTask) {
      return nextTask ? nextTask.order / 2 : 1000;
    }
    if (!nextTask) {
      return prevTask.order + 1000;
    }
    return (prevTask.order + nextTask.order) / 2;
  };

  const getTaskById = (id) => {
    for (const list of lists) {
      const task = list.tasks?.find((t) => t._id === id);
      if (task) return task;
    }
    return null;
  };

  return {
    activeId,
    activeType,
    handleDragStart,
    handleDragEnd,
    getTaskById,
  };
};
