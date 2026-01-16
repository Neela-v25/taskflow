"use client"

import Button from "@mui/material/Button";
import { useBoardTasks } from "../hooks/useBoardTasks";
import { useSelector } from "react-redux";
import AddCardMenu from "../features/Views/AddCardMenu";

function AddCardButton() {
  const { setDropDownAction } = useBoardTasks();
  const dropDownAction = useSelector((state) => state.board.dropDownAction);
  return (
    <div className="relative">
      <Button
        variant="contained"
        sx={{ marginRight: "auto" }}
        onClick={() => setDropDownAction("addcard")}
      >
        + Add
      </Button>
      {dropDownAction === "addcard" && <AddCardMenu position="bottom-full left-0" />}
    </div>
  );
}

export default AddCardButton;
