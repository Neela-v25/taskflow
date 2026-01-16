"use client";
import { DeleteSweep } from "@mui/icons-material";
import ChecklistIcon from "@mui/icons-material/Checklist";
import { useRef, useState } from "react";

function CheckListSection({ updateInput, list }) {
  const [checkedItems, setCheckedItems] = useState(
    list.length > 0 ? list : [{ checked: false, value: "" }]
  );
  const itemRef = useRef(null);
  const eachPV = 100 / checkedItems.length;
  const [progressValue, setProgressValue] = useState(
    list.length > 0 ? list.filter((item) => item.checked).length * eachPV : 0
  );

  const saveChecklist = (list) => {
    updateInput("checkList", list);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setCheckedItems((prev) => [...prev, { checked: false, value: "" }]);
    }
    itemRef?.current?.focus();
  };

  const handleChange = (e, index) => {
    let temp = [...checkedItems];
    temp[index] = {
      checked: false,
      value: e.target.value,
    };
    setCheckedItems(temp);
  };

  const handleChecked = (index) => {
    let temp = [...checkedItems];
    temp[index] = {
      checked: !temp[index].checked,
      value: temp[index].value,
    };
    if (temp[index].checked) {
      setProgressValue((prev) => prev + eachPV);
    } else {
      setProgressValue((prev) => prev - eachPV);
    }
    setCheckedItems(temp);
  };

  const deleteItem = (index) => {
    setCheckedItems((prev) => prev.filter((_, i) => i !== index));
  };

  const onDeleteList = () => {
    saveChecklist([]);
    setCheckedItems([]);
    setProgressValue(0)
  };
  console.log("CI", checkedItems);
  return (
    <div id="checklist" className="flex flex-col gap-1 mt-2">
      <div className="flex gap-2 items-center">
        <ChecklistIcon />
        <h3>Checklist</h3>
        <button
          className="text-sm w-fit p-1.5 bg-gray-400 self-end"
          onClick={onDeleteList}
        >
          Remove
        </button>
        <button
          className="text-sm w-fit p-1.5 bg-gray-400 self-end"
          onClick={() => saveChecklist(checkedItems)}
        >
          Save
        </button>
      </div>
      <span className="inline-flex gap-2 items-center mt-1 ml-5">
        <label className="text-sm">{progressValue.toFixed(0)}%</label>
        <progress
          max="100"
          value={progressValue}
          className="w-40 h-2 [&::-webkit-progress-bar]:rounded-lg [&::-webkit-progress-value]:rounded-lg [&::-webkit-progress-bar]:bg-slate-300 [&::-webkit-progress-value]:bg-green-400 [&::-moz-progress-bar]:bg-green-400"
        >
          {progressValue}%
        </progress>
      </span>
      <div className="flex flex-col gap-1 ml-5">
        {checkedItems.map((item, index) => (
          <span className="flex gap-2 items-center" key={index}>
            <input
              type="checkbox"
              defaultChecked={item.checked}
              onChange={() => handleChecked(index)}
            />
            <input
              type="text"
              className="border border-gray-200 outline-blue-300 p-1.5"
              onKeyDown={handleKeyDown}
              value={item.value}
              onChange={(e) => handleChange(e, index)}
              ref={itemRef}
            />
            <DeleteSweep onClick={() => deleteItem(index)} />
          </span>
        ))}
      </div>
    </div>
  );
}

export default CheckListSection;
