"use client";

import DateRangeIcon from "@mui/icons-material/DateRange";
import { useState, useMemo } from "react";
import CheckListSection from "./CheckListSection";
import DescriptionSection from "./DescriptionSection";
import AttachmentsSection from "./AttachmentsSection";
import ModalButtons from "./ModalButtons";

function TaskModalSections({ selectedTask, updateInput, comments }) {
  const [dueDate, setDueDate] = useState(selectedTask.dueDate);
  const [label, setLabel] = useState(selectedTask.label || "");
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);

  const attachments = useMemo(() => {
    if (!comments) return [];
    return comments.flatMap((c) => c.attachments || []);
  }, [comments]);

  return (
    <>
      <ModalButtons
        setIsChecklistOpen={setIsChecklistOpen}
        updateInput={updateInput}
        selectedTask={selectedTask}
        label={label}
        setLabel={setLabel}
      />
      <div className="flex flex-col w-1/2">
        <div className="flex gap-4">
          <div className="flex flex-col">
            <span className="flex items-center gap-1">
              <DateRangeIcon />
              Due date
            </span>
            <input
              type="date"
              className="w-30 ml-6 mt-2"
              value={dueDate}
              onChange={(e) =>
                updateInput("dueDate", e.target.value, setDueDate)
              }
            />
          </div>
          {label && (
            <div className="flex flex-col gap-2">
              <span>Label</span>
              <div className={`h-5 w-10 ${label}`}></div>
            </div>
          )}
        </div>
        <DescriptionSection
          updateInput={updateInput}
          selectedTask={selectedTask}
        />
        {attachments.length > 0 && (
          <AttachmentsSection attachments={attachments} />
        )}
        {(isChecklistOpen || selectedTask.checkList.length > 0) && (
          <CheckListSection
            list={selectedTask.checkList}
            updateInput={updateInput}
          />
        )}
      </div>
    </>
  );
}

export default TaskModalSections;
