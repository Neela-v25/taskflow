"use client";

import { useDispatch, useSelector } from "react-redux";
import MenuCard from "../../../components/MenuCard";
import { boardActions } from "../../../store/boardSlice";

export const OptionsWrapper = ({ title, options = [], itemKey }) => {
  const dispatch = useDispatch();

  const handleChange = (index) => {
    dispatch(
      boardActions.setFilterOptions({
        itemKey, //duedate || label
        index,
      })
    );
  };
  return (
    <div className="flex flex-col gap-2 mb-4">
      <h3 className="text-gray-500 font-semibold">{title}</h3>
      <ul>
        {options.map((item, index) => (
          <div key={index} className="space-x-2">
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => handleChange(index)}
            />
            {itemKey !== "label" ? (
              <label>{item.value}</label>
            ) : (
              <div className={`${item.value} h-4 w-7/12 inline-block`}></div>
            )}
          </div>
        ))}
      </ul>
    </div>
  );
};

export default function FilterMenu({ onClose }) {
  const filterOptions = useSelector((state) => state.board.filterOptions);

  return (
    <MenuCard cardTitle="Filter" onClose={onClose}>
      <OptionsWrapper
        title="Due date"
        options={filterOptions.dueDate}
        itemKey="dueDate"
      />
      <OptionsWrapper
        title="Label"
        options={filterOptions.label}
        itemKey="label"
      />
    </MenuCard>
  );
}
