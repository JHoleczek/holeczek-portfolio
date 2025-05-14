"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

type NavContextType = {
  isNavVisible: boolean;
  setIsNavVisible: (visible: boolean) => void;
};

const NavContext = createContext<NavContextType>({
  isNavVisible: true,
  setIsNavVisible: () => {},
});

export function NavProvider({ children }: { children: ReactNode }) {
  const [isNavVisible, setIsNavVisible] = useState(true);

  return (
    <NavContext.Provider value={{ isNavVisible, setIsNavVisible }}>
      {children}
    </NavContext.Provider>
  );
}

export const useNav = () => useContext(NavContext);
