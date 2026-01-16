/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGetAllBoardsQuery } from "../store/boardApi";

function SearchBar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const { data: boards } = useGetAllBoardsQuery();
  const [searchResults, setSearchResults] = useState([]);
  const router = useRouter();

  useEffect(() => {
    if (!searchText) {
      setSearchResults(boards);
    }
    const temp = boards?.filter((item) =>
      item?.boardName?.toLowerCase().includes(searchText.toLowerCase())
    );
    setSearchResults(temp);
  }, [searchText, boards]);

  const onSearch = (e) => {
    setIsSearchOpen(true);
    setSearchText(e.target.value);
  };

  const onSelectBoard = (board) => {
    router.replace(`/${board._id}/${board.boardName}`);
    setIsSearchOpen(false);
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        className="w-full h-8 border border-gray-300 rounded outline-none p-3"
        placeholder="Search for a board"
        value={searchText}
        onChange={onSearch}
      />
      {isSearchOpen && (
        <ul className="absolute border border-gray-300 bg-white z-40 p-4 list-none w-full rounded top-10 shadow-md">
          {searchResults?.map((item) => (
            <li
              className="p-1 hover:bg-gray-200 cursor-pointer not-last:border-b not-last:border-b-gray-200"
              key={item._id}
              onClick={() => onSelectBoard(item)}
            >
              {item.boardName}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
