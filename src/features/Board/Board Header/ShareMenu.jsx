/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import MenuCard from "../../../components/MenuCard";
import { useGetAllUsersQuery } from "../../../store/userApi";
import { useBoardTasks } from "../../../hooks/useBoardTasks";
import { useSelector } from "react-redux";
import Divider from "@mui/material/Divider";
import SmallLoader from "../../../components/SmallLoader";

export default function ShareMenu({ onClose, boardId }) {
  const [searchText, setSearchText] = useState("");
  const [isResultsOpen, setIsResultsOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [members, setMembers] = useState([]);
  const { data: users, isLoading } = useGetAllUsersQuery();
  const { onUpdateBoard, boardUpdateLoading } = useBoardTasks();
  const activeBoard = useSelector((state) => state.board.activeBoard);

  useEffect(() => {
    let filteredUsers = users?.filter(
      (user) =>
        user.email.toLowerCase().includes(searchText) ||
        user.name.toLowerCase().includes(searchText),
    );
    setSearchResults(filteredUsers);
  }, [searchText, users]);

  useEffect(() => {
    const memberIds = [activeBoard?.owner, ...activeBoard?.collaborators];
    setMembers(users?.filter((user) => memberIds.includes(user._id)));
  }, [activeBoard, users]);

  const handleChange = (e) => {
    setSearchText(e.target.value);
    setIsResultsOpen(true);
  };

  const handleClick = (user) => {
    setIsResultsOpen(false);
    let temp = [...selectedUsers];
    temp.push(user);
    setSelectedUsers(temp);
    setSearchText("");
  };

  const onShare = () => {
    let userIds = selectedUsers.map((user) => user._id);
    onUpdateBoard(boardId, {
      collaborators: [...members, ...userIds],
    });
    if (!boardUpdateLoading) {
      setSelectedUsers([]);
    }
  };

  const onRemoveMember = (user) => {
    let filteredMembers = members.filter((member) => member._id !== user);
    onUpdateBoard(boardId, {
      collaborators: filteredMembers,
    });
  };

  return (
    <MenuCard cardTitle="Share Board" onClose={onClose}>
      {selectedUsers.length > 0 && (
        <div className="mb-4">
          {selectedUsers.map((user) => (
            <span
              key={user._id}
              className="bg-gray-300 rounded text-sm p-1.5 mr-2"
            >
              {user.name} <button>X</button>
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2 mt-4 mb-4 items-center relative">
        <input
          type="text"
          className="border border-gray-400 rounded-md px-1 w-9/12 h-10"
          value={searchText}
          onChange={handleChange}
          placeholder="Search for a user"
        />
        <button
          className={`${
            selectedUsers.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-cyan-600"
          } text-white rounded shadow-md h-10 w-3/12`}
          disabled={selectedUsers.length === 0}
          onClick={onShare}
        >
          Share
        </button>
        {isResultsOpen && (
          <ul className="border border-gray-300 rounded-md p-1 overflow-y-auto max-h-1/3 min-h-fit absolute z-40 top-15 bg-white shadow-md shadow-gray-300 w-full">
            {isLoading && <SmallLoader />}
            {searchResults?.map((user) => (
              <li
                key={user._id}
                className="mb-2 hover:bg-gray-300 hover:rounded-md p-1 cursor-pointer"
                onClick={() => handleClick(user)}
              >
                {user.email}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-col mt-5">
        <strong>Members</strong>
        <ul>
          {!members ? (
            <SmallLoader />
          ) : (
            members.map((item) => (
              <div key={item._id}>
                <li
                  className={`flex ${
                    item._id === activeBoard.owner
                      ? "gap-18"
                      : "justify-between"
                  } mb-2`}
                >
                  {item.name}
                  <span>
                    {item._id === activeBoard.owner ? "Owner" : "Member"}
                  </span>
                  {item._id !== activeBoard.owner && (
                    <button onClick={() => onRemoveMember(item._id)}>
                      Remove
                    </button>
                  )}
                </li>
                <Divider />
              </div>
            ))
          )}
        </ul>
      </div>
    </MenuCard>
  );
}
