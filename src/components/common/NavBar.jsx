"use client";

import { useState } from "react";
import Image from "next/image";
import Icons from "./Icons";

const NavBar = ({ onMenuClick }) => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-3 z-30 mb-4 rounded-30 bg-custom-gray">
      <div className="relative flex h-17.5 items-center gap-3 rounded-30 bg-custom-gray px-3 md:h-24.5 sm:px-6">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="focus-ring flex cursor-pointer h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-dark-green lg:hidden"
        >
          <Icons icon="menu" />
        </button>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Open search"
          className="focus-ring flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-light-black sm:hidden"
        >
          <Icons icon="search" className="h-6.25 w-6.25" />
        </button>

        <label className="relative hidden h-11 min-w-0 flex-1 items-center rounded-full bg-white sm:flex sm:h-11.5 sm:max-w-79">
          <Icons icon="search" className="ml-4 h-6.25 w-6.25 shrink-0 text-light-black" />
          <input
            type="search"
            placeholder="Search task"
            className="focus-ring h-full min-w-0 flex-1 bg-transparent px-3 text-base placeholder:text-base text-light-black outline-none! placeholder:text-light-black"
          />
          <span className="mr-3 flex h-6.5 w-full max-w-11.5 items-center justify-center gap-0.5 rounded-5 bg-[#E9E9E9] text-[12px] font-medium leading-100 text-black">
            <Icons icon="command" />F
          </span>
        </label>

        {searchOpen && (
          <div className="absolute inset-x-3 top-1/2 z-10 flex h-11 -translate-y-1/2 items-center rounded-full bg-white shadow-sm sm:hidden">
            <Icons icon="search" className="ml-4 h-6.25 w-6.25 shrink-0 text-light-black" />
            <input
              type="search"
              autoFocus
              placeholder="Search task"
              onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
              className="focus-ring h-full min-w-0 flex-1 bg-transparent px-3 text-base placeholder:text-base text-light-black outline-none! placeholder:text-light-black"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="focus-ring mr-1.5 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E9E9E9] text-black"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1l12 12M13 1L1 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        )}

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Messages"
            className="group relative isolate flex h-11 w-11 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white text-ink transition-shadow duration-500 hover:shadow-[0_0_18px_rgba(21,82,52,0.35)] sm:h-12.5 sm:w-12.5 focus-ring"
          >
            <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-dark-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150" />

            <span className="absolute inset-0 z-0 translate-x-[-150%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[150%]" />

            <span className="relative z-10 flex items-center justify-center transition-colors duration-300 group-hover:text-white">
              <Icons icon="mail" />
            </span>
          </button>

          <button
            type="button"
            aria-label="Notifications"
            className="group relative isolate flex h-11 w-11 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white text-ink transition-shadow duration-500 hover:shadow-[0_0_18px_rgba(21,82,52,0.35)] sm:h-12.5 sm:w-12.5 focus-ring"
          >
            <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-dark-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150" />

            <span className="absolute inset-0 z-0 translate-x-[-150%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[150%]" />

            <span className="relative z-10 flex items-center justify-center transition-colors duration-300 group-hover:text-white">
              <Icons icon="bell" />
            </span>
          </button>

          <div className="flex items-center gap-3">
            <Image
              src="/assets/images/webp/avatar.webp"
              alt="Ciara Thomas"
              width={50}
              height={50}
              className="h-11 w-11 rounded-full object-cover sm:h-12.5 sm:w-12.5"
            />
            <div className="hidden leading-120 md:block">
              <p className="text-base font-semibold text-black leading-120 xl:leading-6">
                Ciara Thomas
              </p>
              <p className="text-base font-light text-light-black leading-120 xl:leading-6">
                cthomas@mail.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
