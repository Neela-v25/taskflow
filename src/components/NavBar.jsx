"use client";

import Button from "@mui/material/Button";
import { useState } from "react";
import CreateBoardMenu from "../features/Board/CreateBoardModal";
import SearchBar from "./SearchBar";
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session } = useSession();

  const handleClick = () => {
    setIsMenuOpen((prev) => !prev);
  };
  return (
    <div className="flex justify-between items-center p-6">
      {/* <div className="rounded-full bg-blue-400 flex items-center justify-center h-8 w-8 text-white">
        {(session?.user?.name)[0].toUpperCase() + (session?.user?.name)[session?.user?.name.indexOf(" ")].toUpperCase()}
      </div> */}
      <div className="flex items-center w-4/6 gap-4">
        <SearchBar userId={session?.user?.id}/>
        <div className="relative">
          <Button variant="contained" onClick={handleClick}>
            Create
          </Button>
          {isMenuOpen && (
            <CreateBoardMenu
              position="top-15"
              closeMenu={() => setIsMenuOpen(false)}
            />
          )}
        </div>
      </div>
      <button
        className="p-1 hover:bg-gray-400 rounded"
        onClick={() => signOut({ callbackUrl: "/" })}
      >
        Logout
      </button>
    </div>
  );
}

export default NavBar;
