"use client";

import { useDispatch } from "react-redux";
import { boardActions } from "../../../store/boardSlice";
import { BOARD_THEMES } from "../../../utils/boardThemes";
import MenuCard from "../../../components/MenuCard";
import { useBoardTasks } from "../../../hooks/useBoardTasks";
import { useParams } from "next/navigation";

export default function BackgroundMenu() {
  const dispatch = useDispatch();
  const { onUpdateBoard } = useBoardTasks();
  const { boardId } = useParams();

  const handleClick = (theme) => {
    onUpdateBoard(boardId, {
      boardTheme: theme,
    });
    dispatch(boardActions.setDropDownAction(""));
  };

  return (
    <MenuCard cardTitle="Themes">
      <div className="grid grid-cols-2 gap-3">
        {BOARD_THEMES.map((theme) => (
          <div
            key={theme.background}
            className={`${theme.background} h-35 w-35 rounded-md cursor-pointer hover:shadow-2xl flex items-end justify-center ${theme.mode === "dark" ? 'text-white' : 'text-black'} font-medium`}
            onClick={() => handleClick(theme.background)}
          >
            {theme.name}
          </div>
        ))}
      </div>
    </MenuCard>
  );
}
