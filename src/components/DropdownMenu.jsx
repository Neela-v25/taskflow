"use client";

import { useRef } from "react";
import { useOutsideClick } from "../hooks/useOutsideClick";

export default function DropdownMenu({
  menuList,
  position,
  onClose = () => {},
}) {
  const containerRef = useRef(null);

  const handleClick = (e, menuItem) => {
    e.stopPropagation();
    onClose();
    menuItem.onClick(menuItem.action);
  };

  useOutsideClick(containerRef, onClose);
  return (
    <div
      className={`absolute ${position} bg-white h-fit w-50 p-3 rounded shadow-xl z-9999`}
      ref={containerRef}
    >
      <menu>
        {menuList.map((item) => {
          const { label, icon: Icon } = item;
          return (
            <li
              key={label}
              className="hover:bg-gray-100 cursor-pointer p-1 z-40 flex items-center gap-1"
              onClick={(e) => handleClick(e, item)}
            >
              {Icon && <Icon fontSize="small" />}
              {item.label}
            </li>
          );
        })}
      </menu>
    </div>
  );
}
