"use client";

import Button from "@mui/material/Button";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import MenuCard from "../../components/MenuCard";
import { useRef, useState } from "react";
import DropdownMenu from "../../components/DropdownMenu";
import { useBoardTasks } from "../../hooks/useBoardTasks";
import { useParams } from "next/navigation";
import { useDropdownActions } from "../../hooks/useDropdownActions";
import { useSession } from "next-auth/react";

function AddCardMenu({ position }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [dueDate, setDueDate] = useState("");
  const [selectedList, setSelectedList] = useState({});
  const { boardId } = useParams();
  const inputRef = useRef(null);
  const { addTask, setDropDownAction } = useBoardTasks();
  const { lists } = useDropdownActions();
  const { data: session } = useSession();

  const addNewTask = () => {
    const newTask = {
      taskName: inputRef?.current?.value,
      taskDesc: "",
      boardId,
      dueDate,
      listId: selectedList._id,
      createdBy: session?.user?.id
    };
    addTask(newTask);
    setDropDownAction(null);
  };
  return (
    <MenuCard position={position} cardTitle="Add a card">
      <div className="flex flex-col gap-2">
        <span className="font-medium">Name*</span>
        <input
          className="border border-gray-300 outline-blue-300 p-2 rounded"
          placeholder="Enter the name of the card"
          ref={inputRef}
        />
      </div>
      <div className="flex flex-col gap-2 relative">
        <span className="font-medium">List</span>
        <div
          className="border border-gray-300 outline-blue-300 p-2 rounded flex justify-between cursor-pointer"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {selectedList?.listName || "Select a list"}
          <ArrowDropDownIcon />
          {isMenuOpen && (
            <DropdownMenu
              position="z-10 top-full left-0"
              menuList={lists?.map(list => ({
                label: list.listName,
                action: list,
                onClick: setSelectedList
              }))}
              onClose={() => setIsMenuOpen(false)}
            />
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-medium">Due Date</span>
        <input
          type="date"
          className="border border-gray-300 outline-blue-300 p-2 rounded"
          placeholder="Enter the name of the card"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>
      <Button
        variant="contained"
        sx={{ marginTop: "20px" }}
        onClick={addNewTask}
      >
        Add card
      </Button>
    </MenuCard>
  );
}

export default AddCardMenu;
