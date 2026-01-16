"use client"

import { useState } from "react";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import DropdownMenu from "../../../components/DropdownMenu";
import { useDropdownActions } from "../../../hooks/useDropdownActions";
import LabelMenu from "./LabelMenu";

const ModalButtons = ({ setIsChecklistOpen, updateInput, selectedTask, label, setLabel }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLabelMenuOpen, setIsLabelMenuOpen] = useState(false);
  const { moveTask, lists } = useDropdownActions();

  const handleDropdown = () => {
    setIsMenuOpen((prev) => !prev);
  };


  return (
    <div className="flex justify-between items-center">
      <div className="flex justify-between items-center gap-2 mb-4 *:border *:border-gray-300 *:w-fit *:p-1">
        <div
          className="flex justify-between cursor-pointer relative"
          onClick={handleDropdown}
        >
          {selectedTask.listId.listName}
          <ArrowDropDownIcon />
          {isMenuOpen && (
            <DropdownMenu
              menuList={lists?.map(list => ({
                label: list.listName,
                action: list,
                onClick: moveTask
              }))}
              position="top-full left-0"
              onClose={() => setIsMenuOpen(false)}
            />
          )}
        </div>
        <button onClick={() => setIsChecklistOpen(prev => !prev)}>+ Checklist</button>
        <button onClick={() => setIsLabelMenuOpen((prev) => !prev)}>
          + Label
        </button>
        {isLabelMenuOpen && (
          <LabelMenu
            position="top-25 left-50 h-fit"
            onChangeLabel={updateInput}
            onClose={() => setIsLabelMenuOpen(false)}
            label={label}
            setLabel={setLabel}
          />
        )}
      </div>
    </div>
  );
};

export default ModalButtons;
