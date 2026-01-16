"use client";

import { useState } from "react";
import {
  useDeleteListMutation,
  useUpdateListMutation,
} from "../../../../store/listApi";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import DropdownMenu from "../../../../components/DropdownMenu";
import { useMenuController } from "../../../../hooks/useMenuController";
import LabelMenu from "../../Task/LabelMenu";

function ListHeader({ list }) {
  const [listName, setListName] = useState(list.listName);
  const [isInputOpen, setIsInputOpen] = useState(false);
  const { isOpen, toggleMenu, closeMenu } = useMenuController();
  const [updateList] = useUpdateListMutation();
  const [deleteList] = useDeleteListMutation();
  const { boardId } = useParams();
  const { data: session } = useSession();

  const handleKeyDown = async (e) => {
    if (e.key === "Enter") {
      if (listName !== "" && listName !== list.listName) {
        await updateList({
          boardId,
          listId: list._id,
          updatedBy: session?.user?.id,
          updatedList: { listName },
        });
      }
      setIsInputOpen(false);
    }
  };

  const changeListTheme = async (_, theme) => {
    await updateList({
      boardId,
      listId: list._id,
      updatedBy: session?.user?.id,
      updatedList: { listTheme: theme },
    });
  };

  const onDeleteList = async () => {
    await deleteList({
      boardId,
      listId: list._id,
      logMessage: `deleted list - ${list.listName}`,
      updatedBy: session?.user?.id,
    });
  };

  const LIST_HEADER_MENU = [
    {
      action: "color",
      label: "Change List Color",
      icon: PaletteOutlinedIcon,
      onClick: () => toggleMenu("listTheme"),
    },
    {
      action: "delete",
      label: "Delete List",
      icon: DeleteOutlineOutlinedIcon,
      onClick: onDeleteList,
    },
  ];

  return (
    <div
      className={`flex items-center justify-between shrink-0 ${list.listTheme} text-center p-2 rounded-md`}
    >
      {isInputOpen ? (
        <input
          type="text"
          value={listName}
          onChange={(e) => setListName(e.target.value)}
          onKeyDown={handleKeyDown}
          className="outline-none"
          autoFocus
        />
      ) : (
        <strong onClick={() => setIsInputOpen(true)}>{listName}</strong>
      )}
      <div className="relative">
        <button
          onClick={() => toggleMenu("list")}
          className="text-xl font-extrabold"
        >
          &#8942;
        </button>
        {isOpen("list") && (
          <DropdownMenu
            menuList={LIST_HEADER_MENU}
            position="top-full left-0"
            onClose={closeMenu}
          />
        )}
        {isOpen("listTheme") && (
          <LabelMenu
            position="top-full left-0"
            height="h-65"
            onChangeLabel={changeListTheme}
            onClose={closeMenu}
          />
        )}
      </div>
    </div>
  );
}

export default ListHeader;
