"use client";

import CloseIcon from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import { useRef } from "react";
import { useOutsideClick } from "../hooks/useOutsideClick";
import { boardActions } from "../store/boardSlice";

function MenuCard({
  position = "top-full right-0", //for all the menus
  cardTitle,
  onClose = () => {},
  children,
  height = "h-100",
}) {
  const dispatch = useDispatch();
  const containerRef = useRef(null);

  const handleClose = () => {
    onClose();
    dispatch(boardActions.setDropDownAction(null));
  };

  useOutsideClick(containerRef, handleClose);

  return (
    <div
      ref={containerRef}
      className={`absolute ${position} bg-white ${height} w-80 overflow-y-auto p-3 rounded shadow-2xl shadow-neutral-600 z-999`}
    >
      <div className="flex justify-between items-center">
        <h6 className="text-center mb-2">{cardTitle}</h6>
        <CloseIcon
          onClick={handleClose}
          className="cursor-pointer hover:bg-gray-200 hover:rounded-full"
        />
      </div>
      {children}
    </div>
  );
}

export default MenuCard;
