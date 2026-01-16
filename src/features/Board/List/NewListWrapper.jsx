"use client";

import { useState } from "react";
import { useCreateListMutation } from "../../../store/listApi";
import { useParams } from "next/navigation";

function NewListWrapper() {
  const [isInputOpen, setIsInputOpen] = useState(false);
  const [listName, setListName] = useState("");
  const [createList] = useCreateListMutation();
  const { boardId } = useParams()

  const handleKeyDown = async (e) => {
    if(e.key === "Enter"){
        if(listName){
            await createList({
                boardId,
                listData: {
                    listName,
                }
            })
        }
        setIsInputOpen(false);
    }
  }
  return (
    <div className="bg-white rounded-xl min-w-[190px] p-3 flex flex-col text-black max-h-[calc(100vh-250px)]">
      {isInputOpen && (
        <input
          type="text"
          className="border border-gray-400 rounded-md mb-6 mt-2 p-2 w-11/12"
          value={listName}
          onChange={(e) => setListName(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      )}
      <button
        className={`
          w-11/12 hover:bg-gray-300 text-left
          rounded-md p-1.5 mt-auto shrink-0`}
        onClick={() => setIsInputOpen(true)}
      >
        + Add List
      </button>
    </div>
  );
}

export default NewListWrapper;
