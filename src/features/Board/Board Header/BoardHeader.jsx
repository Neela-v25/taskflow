/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import ViewListIcon from "@mui/icons-material/ViewList";
import BackgroundMenu from "./BackgroundMenu";
import FilterListIcon from "@mui/icons-material/FilterList";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import HorizontalRuleIcon from "@mui/icons-material/HorizontalRule";
import { useState, useRef, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import DropdownMenu from "../../../components/DropdownMenu";
import AboutMenu from "./AboutMenu";
import { useDropdownActions } from "../../../hooks/useDropdownActions";
import ArchivedItemsMenu from "./ArchivedItemsMenu";
import { useParams, useRouter } from "next/navigation";
import { useBoardTasks } from "../../../hooks/useBoardTasks";
import FilterMenu from "./FilterMenu";
import ActivityLogs from "./ActivityLogs";
import { Button } from "@mui/material";
import ShareMenu from "./ShareMenu";
import { useDeleteBoardMutation } from "../../../store/boardApi";
import { useMenuController } from "../../../hooks/useMenuController";
import { SETTINGS_MENU, VIEW_MENU } from "../../../utils/dropDownMenus";
import { BOARD_THEMES } from "../../../utils/boardThemes";
import { UI_BY_MODE } from "../../../utils/uiColorsByMode";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import { boardActions } from "../../../store/boardSlice";

const MENU = {
  SETTINGS: "settings",
  VIEW: "view",
  FILTER: "filter",
  SHARE: "share",
};

function BoardHeader({ activeBoard }) {
  const [boardName, setBoardName] = useState(activeBoard?.boardName || "");
  const inputRef = useRef(null);
  const { openSettingsPanel, changeView } = useDropdownActions();
  const { boardId } = useParams();
  const dropDownAction = useSelector((state) => state.board.dropDownAction);
  const dispatch = useDispatch();
  const { closeMenu, toggleMenu, isOpen } = useMenuController();
  const { onUpdateBoard } = useBoardTasks();
  const [deleteBoard, { isLoading }] = useDeleteBoardMutation();
  const router = useRouter();

  const getDynamicSettingsMenu = useCallback(() => {
    const menus = [
      {
        action: "delete",
        label: "Delete Board",
        icon: DeleteOutlineOutlinedIcon,
        onClick: openSettingsPanel,
      },
      {
        action: "close",
        label: "Close Board",
        icon: HorizontalRuleIcon,
        onClick: () => onUpdateBoard(boardId, { isOpen: false }),
      },
    ];

    return activeBoard?.isOpen ? menus[1] : menus[0];
  }, [activeBoard, boardId, openSettingsPanel, onUpdateBoard]);

  const theme = BOARD_THEMES.find(
    (t) => t.background === activeBoard?.boardTheme
  );

  const mode = theme?.mode || "dark";

  useEffect(() => {
    setBoardName(activeBoard?.boardName ?? "");
  }, [activeBoard]);

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      inputRef.current?.blur();
      onUpdateBoard(boardId, {
        boardName,
      });
    }
  };

  const onDeleteBoard = async () => {
    await deleteBoard({ boardId });
    router.replace("/dashboard");
    dispatch(boardActions.setDropDownAction(null));
  };

  return (
    <div
      className="flex items-center justify-between sticky top-0 backdrop-blur-md backdrop-saturate-150 bg-white/10 border-b border-b-white/20 shadow-sm shadow-black/10 transition-colors duration-300 px-2 py-1 mb-4"
    >
      <input
        className={`outline-none text-xl font-semibold focus:bg-white focus:p-1 focus:rounded ${UI_BY_MODE[mode].text} focus:text-black`}
        type="text"
        value={boardName ?? ""}
        onChange={(e) => setBoardName(e.target.value)}
        onKeyDown={onKeyDown}
        ref={inputRef}
        disabled={!activeBoard?.isOpen}
      />
      <div className="flex gap-4 items-center">
        <div className="relative">
          <ViewListIcon
            onClick={() => toggleMenu(MENU.VIEW)}
            sx={{
              marginLeft: "auto",
              cursor: "pointer",
              color: UI_BY_MODE[mode].icon,
            }}
          />
          {isOpen(MENU.VIEW) && (
            <DropdownMenu
              menuList={VIEW_MENU.map((item) => ({
                ...item,
                onClick: () => changeView(item.action),
              }))}
              position="top-full left-0"
              onClose={closeMenu}
            />
          )}
        </div>
        <div className="relative">
          <FilterListIcon
            className="cursor-pointer"
            onClick={() => toggleMenu(MENU.FILTER)}
            sx={{ color: UI_BY_MODE[mode].icon }}
          />
          {isOpen(MENU.FILTER) && (
            <FilterMenu position="-left-10 top-10" onClose={closeMenu} />
          )}
        </div>
        <div className="relative">
          <Button
            variant="contained"
            onClick={() => toggleMenu(MENU.SHARE)}
            sx={{
              color: UI_BY_MODE[mode].button.color,
              backgroundColor: UI_BY_MODE[mode].button.background,
            }}
            disabled={!activeBoard?.isOpen}
          >
            + Share
          </Button>
          {isOpen(MENU.SHARE) && (
            <ShareMenu onClose={closeMenu} boardId={boardId} />
          )}
        </div>
        <div className="relative">
          <button
            className={`text-5xl text-center ${UI_BY_MODE[mode].text}`}
            onClick={() => toggleMenu(MENU.SETTINGS)}
          >
            <sup>...</sup>
          </button>
          {isOpen(MENU.SETTINGS) && (
            <DropdownMenu
              menuList={[
                ...SETTINGS_MENU.map((item) => ({
                  ...item,
                  onClick: () => openSettingsPanel(item.action),
                })),
                getDynamicSettingsMenu(),
              ]}
              onClose={closeMenu}
              position={"top-full right-full"}
            />
          )}
          {dropDownAction === "background" && activeBoard?.isOpen && (
            <BackgroundMenu />
          )}
          {dropDownAction === "about" && <AboutMenu />}
          {dropDownAction === "archived" && <ArchivedItemsMenu />}
          {dropDownAction === "activity" && <ActivityLogs boardId={boardId} />}
          {dropDownAction === "delete" && (
            <DeleteConfirmationModal
              deleteBoard={onDeleteBoard}
              closeModal={() => dispatch(boardActions.setDropDownAction(null))}
              isLoading={isLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default BoardHeader;
