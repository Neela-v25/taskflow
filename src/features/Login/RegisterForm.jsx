"use client";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import IconButton from "@mui/material/IconButton";
import Link from "next/link";
import { useState } from "react";

export default function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAccountCreated, setIsAccountCreated] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/api/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });

    if (res.ok) {
      setIsAccountCreated(true);
    }
  };

  const handleChange = (e, setter) => {
    if (e.target.value) {
      setter(e.target.value);
    }
  };
  return (
    <>
      {!isAccountCreated && (
        <form className="flex flex-col gap-4 mt-45" onSubmit={onSubmit}>
          <label className="text-white font-semibold">Name </label>
          <input
            className="bg-white text-black rounded-md shadow-2xl w-9/12 h-10 outline-none p-2"
            type="text"
            placeholder="Type your full name"
            onChange={(e) => handleChange(e, setName)}
          />
          <label className="text-white font-semibold">Email </label>
          <input
            className="bg-white text-black rounded-md shadow-2xl w-9/12 h-10 outline-none p-2"
            type="email"
            placeholder="Type your email"
            onChange={(e) => handleChange(e, setEmail)}
          />
          <label className="text-white font-semibold">Password</label>
          <div className="flex justify-between bg-white text-black rounded-md shadow-2xl w-9/12 h-10 p-2">
            <input
              className="outline-none"
              type={isPasswordVisible ? "text" : "password"}
              placeholder="Type a password"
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
            Register Account
          </button>
          <div className="text-white">
            Already have an account?{" "}
            <Link href="/" className="underline">
              Login
            </Link>
          </div>
        </form>
      )}
      {isAccountCreated && (
        <div className=" text-white h-full flex flex-col gap-3 items-center justify-center">
          <p className="text-4xl text-center">Account Created Successfully!</p>
          <Link href="/" className="underline text-2xl">
            Login
          </Link>
        </div>
      )}
    </>
  );
}
