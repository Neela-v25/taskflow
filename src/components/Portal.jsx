"use client";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

export default function Portal({ children }) {
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(children, document.getElementById("modal-root"));
}
