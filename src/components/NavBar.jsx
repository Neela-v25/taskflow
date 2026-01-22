"use client";

import Button from "@mui/material/Button";
import HomeIcon from "@mui/icons-material/Home";
import { useState } from "react";
import CreateBoardMenu from "../features/Board/CreateBoardModal";
import SearchBar from "./SearchBar";
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";
import { useDispatch } from "react-redux";
import { boardActions } from "../store/boardSlice";
import { useRouter } from "next/navigation";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session } = useSession();
  const dispatch = useDispatch();
  const router = useRouter();

  const handleClick = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: "/" });
    dispatch(boardActions.setLoadingBoard(true));
  };

  return (
    <div className="flex justify-between items-center p-6">
      <div className="flex items-center w-4/6 gap-4">
        <HomeIcon
          fontSize="medium"
          onClick={() => router.push("/dashboard")}
          className="cursor-pointer"
        />
        <SearchBar userId={session?.user?.id} />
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
      <Button variant="contained" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}

export default NavBar;
