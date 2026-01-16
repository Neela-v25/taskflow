"use client";

import Button from "@mui/material/Button";
import SubjectIcon from "@mui/icons-material/Subject";
import { useState } from "react";

const DescriptionSection = ({ updateInput, selectedTask }) => {
  const [desc, setDesc] = useState(selectedTask.taskDesc || "");
  const [isTextAreaOpen, setIsTextAreaOpen] = useState(false);

  const onSave = () => {
    toggleTextArea(false);
    updateInput("taskDesc", desc);
  };
  const toggleTextArea = (toggle) => {
    setIsTextAreaOpen(toggle);
  };
  return (
    <>
      <div>
        <span className="flex items-center gap-1 mt-4">
          <SubjectIcon />
          Description
        </span>
      </div>
      {!isTextAreaOpen && (
        <div
          className={`mt-4 ml-7 ${
            !selectedTask.taskDesc && "font-extralight text-sm"
          } ${desc && "font-normal"}`}
          onClick={() => toggleTextArea(true)}
        >
          {desc || "Click to add description"}
        </div>
      )}
      <textarea
        className={`rounded border-2 border-gray-300 mt-4 h-50 w-full overflow-y-auto p-2 outline-blue-400 resize-none ${
          !isTextAreaOpen && "hidden"
        }`}
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      ></textarea>
      {isTextAreaOpen && (
        <div className="flex gap-5 mt-3">
          <Button variant="contained" onClick={onSave}>
            Save
          </Button>
          <Button variant="outlined" onClick={() => toggleTextArea(false)}>
            Cancel
          </Button>
        </div>
      )}
    </>
  );
};

export default DescriptionSection;
