"use client"

import { useDispatch } from "react-redux";
import { boardActions } from "../store/boardSlice";
import CloseIcon from "@mui/icons-material/Close";
import { Divider } from "@mui/material";

function Modal({ modaltTitle, children }) {
  const dispatch = useDispatch();
  const handleClose = () => {
    dispatch(boardActions.closeDialog());
  };
  return (
    <div className="fixed inset-0 backdrop-blur-xs bg-black/70 z-20">
      <dialog
        className="fixed inset-0 m-auto bg-white min-h-fit max-h-3/4 w-9/12 rounded-md shadow-md p-4 flex flex-col gap-2"
        open
      >
        <div className="flex justify-between shrink-0">
          <h5 className="font-medium">
            {modaltTitle === "task" ? "Card Details" : "Select a board to switch"}
          </h5>
          <CloseIcon className="cursor-pointer" onClick={handleClose} />
        </div>
        <Divider flexItem={true} />
        {children}
      </dialog>
    </div>
  );
}

export default Modal;
