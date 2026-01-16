"use client";

import { useCallback, useState } from "react";

export const useMenuController = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  const closeMenu = () => {
    setActiveMenu(null);
  };

  const openMenu = (menu) => {
    setActiveMenu(menu);
  };

  const isOpen = useCallback((menu) => activeMenu === menu, [activeMenu]);

  return {
    toggleMenu,
    activeMenu,
    closeMenu,
    openMenu,
    isOpen
  };
};
