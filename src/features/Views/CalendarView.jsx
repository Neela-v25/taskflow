"use client";

import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import {
  startOfMonth,
  startOfWeek,
  addDays,
  addMonths,
  subMonths,
  format,
  isSameMonth,
  isSameDay,
} from "date-fns";
import { useState } from "react";
import { useBoardTasks } from "../../hooks/useBoardTasks";
import AddCardButton from "../../components/AddCardButton";

function CalendarView({ allTasks }) {
  const [currMonth, setCurrMonth] = useState(new Date());

  const monthStart = startOfMonth(currMonth);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 0 }); // Always Sunday

  const today = new Date();

  const { handleTaskSelect } = useBoardTasks();

  let day = startDate;
  const rows = [];

  for (let week = 0; week < 6; week++) {
    // ALWAYS 6 rows
    const days = [];

    for (let i = 0; i < 7; i++) {
      const dayStr = format(day, "yyyy-MM-dd");

      days.push(
        <div
          key={dayStr}
          className={`border-b not-last:border-r border-gray-300 overflow-hidden min-h-28
            ${!isSameMonth(day, currMonth) ? "bg-gray-200 font-extralight" : ""}
            ${isSameDay(day, today) ? "bg-blue-200 font-bold" : ""}`}
        >
          <h4 className="ml-1">{format(day, "d")}</h4>

          {/* Tasks for this date */}
          <div className="flex flex-col gap-1 ml-1 mb-2 mt-1">
            {allTasks
              .filter((item) => item.dueDate === dayStr)
              .map((item) => (
                <div
                  key={item._id}
                  className="w-26 bg-white rounded shadow-md p-1 text-xs cursor-pointer"
                  onClick={() => handleTaskSelect(item)}
                >
                  {item.taskName}
                </div>
              ))}
          </div>
        </div>
      );

      day = addDays(day, 1);
    }

    rows.push(
      <div key={`week-${week}`} className="grid grid-cols-7">
        {days}
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-md shadow overflow-hidden flex flex-col max-h-[55vh]">
        {/* Month Nav */}
        <div className="flex gap-4 items-center mt-2 mb-1">
          <ChevronLeftIcon
            onClick={() => setCurrMonth((prev) => subMonths(prev, 1))}
            className="cursor-pointer"
          />
          <h4 className="font-medium">{format(currMonth, "MMM yyyy")}</h4>
          <ChevronRightIcon
            onClick={() => setCurrMonth((prev) => addMonths(prev, 1))}
            className="cursor-pointer"
          />
        </div>

        {/* Weekdays */}
        <div className="sticky top-12 z-10 bg-white border-b grid grid-cols-7 text-sm font-medium text-center text-gray-500">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="py-2">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar Rows */}
        <div className="overflow-y-auto mt-3 text-center">{rows}</div>
      </div>

      {/* Add Card Button */}
      <AddCardButton />
    </>
  );
}

export default CalendarView;
