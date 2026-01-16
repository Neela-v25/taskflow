"use client";

import { useCallback } from "react";
import { arrayMove } from "@dnd-kit/sortable";

export function useListDnd(lists, setLists, boardId) {
  console.log('inside listdnd')
  const handleListDrop = useCallback(
    async (event) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;

      // Always work on position-sorted lists
      const ordered = [...lists].sort(
        (a, b) => a.position - b.position
      );

      const oldIndex = ordered.findIndex(
        (l) => l._id === active.id
      );
      const newIndex = ordered.findIndex(
        (l) => l._id === over.id
      );

      if (oldIndex === -1 || newIndex === -1) return;

      // Visual reorder
      const newOrder = arrayMove(ordered, oldIndex, newIndex);

      // Neighbors after drop
      const prev = newOrder[newIndex - 1];
      const next = newOrder[newIndex + 1];

      let newPosition;

      if (!prev && next) {
        // moved to start
        newPosition = next.position / 2;
      } else if (prev && !next) {
        // moved to end
        newPosition = prev.position + 1000;
      } else if (prev && next) {
        // moved between
        newPosition = (prev.position + next.position) / 2;
      } else {
        newPosition = 1000;
      }

      // Optimistic UI update
      setLists((prevLists) =>
        prevLists.map((l) =>
          l._id === active.id
            ? { ...l, position: newPosition }
            : l
        )
      );

      // Persist
      try {
        await fetch(`/api/boards/${boardId}/lists/reorder`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            listId: active.id,
            boardId,
            position: newPosition,
          }),
        });
      } catch (err) {
        console.error("List reorder failed", err);
        // Optional: rollback
      }
    },
    [lists, setLists, boardId]
  );

  return { handleListDrop };
}
