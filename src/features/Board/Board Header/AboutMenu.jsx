"use client";

import { useSelector } from "react-redux";
import PersonIcon from "@mui/icons-material/Person";
import Button from "@mui/material/Button";
import { useSession } from "next-auth/react";
import MenuCard from "../../../components/MenuCard";
import { useState } from "react";
import { useBoardTasks } from "../../../hooks/useBoardTasks";
import { useParams } from "next/navigation";

export default function AboutMenu() {
  const activeBoard = useSelector((state) => state.board.activeBoard);
  const [desc, setDesc] = useState(activeBoard?.boardDesc);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { data: session } = useSession();
  const { onUpdateBoard, boardUpdateLoading } = useBoardTasks();
  const { boardId } = useParams();

  const onSaveDescription = () => {
    onUpdateBoard(boardId, { boardDesc: desc})
    if(!boardUpdateLoading) setIsEditOpen(false)
  }

  return (
    <MenuCard cardTitle="About this board">
      <div className="flex flex-col gap-4 mt-4">
        <div className="flex gap-3">
          <PersonIcon />
          <h3>{session?.user?.name}</h3>
        </div>
        <hr />
        <strong>Description</strong>
        {!isEditOpen && (
          <p
            className="text-sm text-gray-700 whitespace-pre-wrap cursor-pointer"
            onClick={() => setIsEditOpen(true)}
          >
            {desc || "Click to add description"}
          </p>
        )}
        {isEditOpen && (
          <>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              autoFocus
              className="w-full min-h-20 p-2 border rounded resize-none text-sm"
            />

            <div className="flex gap-5 mt-3">
              <Button variant="contained" onClick={onSaveDescription} disabled={boardUpdateLoading}>
                Save
              </Button>
              <Button variant="outlined" onClick={() => setIsEditOpen(false)}>
                Cancel
              </Button>
            </div>
          </>
        )}
      </div>
    </MenuCard>
  );
}
