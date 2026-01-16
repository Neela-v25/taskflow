"use client"

import { useSelector } from "react-redux";
import PersonIcon from '@mui/icons-material/Person';
import { useSession } from "next-auth/react";
import MenuCard from "../../../components/MenuCard";

export default function AboutMenu(){
    const activeBoard = useSelector(state => state.board.activeBoard);
    const {data: session} = useSession();
    return (
      <MenuCard cardTitle="About this board">
        <div className="flex flex-col gap-4 mt-4">
            <div className="flex gap-3">
                <PersonIcon />
                <h3>{session?.user?.name}</h3>
            </div>
            <hr />
            <strong>Description</strong>
            <p>{activeBoard.boardDesc}</p>
        </div>
      </MenuCard>
    );
  };