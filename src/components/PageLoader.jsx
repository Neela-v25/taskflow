"use client";

import { useSelector } from "react-redux";

export default function PageLoader() {
  const isLoading = useSelector((state) => state.board.loadingBoard);
  if (!isLoading) return null;
  return (
    <div className="fixed inset-0 backdrop-blur-xs z-20 grid place-content-center">
      <div className="animate-pulse flex gap-0.5 items-center justify-center h-full">
        <div className="card-loader delay-0" />
        <div className="card-loader delay-150" />
        <div className="card-loader delay-300" />
      </div>
    </div>
  );
}
