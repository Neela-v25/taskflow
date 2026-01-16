/* eslint-disable react-hooks/immutability */
"use client";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import IconButton from "@mui/material/IconButton";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import CircularProgress from "@mui/material/CircularProgress";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { boardActions } from "@/store/boardSlice";
import BoardSkeleton from "@/features/Board/BoardSkeleton";

export default function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const loadingBoard = useSelector((state) => state.board.loadingBoard);
  const router = useRouter();
  const dispatch = useDispatch();
  let userId;

  const navigateToBoards = async () => {
    const sessionResponse = await fetch(
      "http://localhost:3000/api/auth/session"
    );
    const session = await sessionResponse.json();
    userId = session?.user?.id;

    if (userId) {
      router.replace(`/dashboard`);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (res.error) {
        setError("*Invalid credentials! Try Again.");
        setIsLoading(false);
      }
      if (res.ok) {
        console.log("Signed in");
        setIsLoading(false);
        dispatch(boardActions.setLoadingBoard(true));
        navigateToBoards();
      }
    } catch (err) {
      console.log("Error in logging in: ", err);
    }
  };
  const handleChange = (e, setter) => {
    setter(e.target.value);
  };

  return (
    <form className="flex flex-col gap-4 w-full h-full" onSubmit={onSubmit}>
      <label className="text-white font-semibold">Email </label>
      <input
        className="bg-white text-black rounded-md shadow-2xl w-9/12 h-10 outline-none p-2"
        type="email"
        value={email}
        onChange={(e) => handleChange(e, setEmail)}
      />
      <label className="text-white font-semibold">Password</label>
      <div className="flex justify-between bg-white text-black rounded-md shadow-2xl w-9/12 h-10 p-2">
        <input
          className="outline-none"
          type={isPasswordVisible ? "text" : "password"}
          value={password}
          onChange={(e) => handleChange(e, setPassword)}
        />
        <IconButton onClick={() => setIsPasswordVisible((prev) => !prev)}>
          {!isPasswordVisible ? (
            <VisibilityIcon className="cursor-pointer" />
          ) : (
            <VisibilityOffIcon className="cursor-pointer" />
          )}
        </IconButton>
      </div>
      <button className="rounded-md bg-white shadow-2xl w-3/12 p-2 mt-5">
        {isLoading ? <CircularProgress size={15} /> : "Login"}
      </button>
      {error && <div className="w-fit p-2 bg-red-500">{error}</div>}
      <div>
        Don&apos;t have an account?{" "}
        <Link href="/register" className="underline">
          Register
        </Link>
      </div>
      {loadingBoard && (
        <div className="fixed inset-0 backdrop-blur-xs z-20 grid place-content-center">
          <BoardSkeleton />
        </div>
      )}
    </form>
  );
}
