"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import SideBar from "./SideBar";
import NavBar from "./NavBar";

const AppShell = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const mainRef = useRef(null);

  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-1 items-start gap-4 py-3 px-4">
      <SideBar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex h-[calc(100dvh-2rem)] min-w-0 flex-1 flex-col">
        <NavBar onMenuClick={() => setMenuOpen(true)} />

        <main
          ref={mainRef}
          className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain rounded-30 bg-custom-gray p-4 sm:pb-6 sm:px-6 sm:pt-8 *:shrink-0"
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;
