"use client";

import { usePathname } from "next/navigation";
import Icons from "../common/Icons";
import { getTitle } from "../common/navItems";

const DashHeader = () => {
  const title = getTitle(usePathname());

  return (
    <div className="flex flex-col mb-5 md:mb-8 gap-4 sm:flex-row items-start sm:items-start sm:justify-between">
      <div>
        <h1 className="text-[30px] md:text-[34px] font-medium xl:leading-6 leading-120 tracking-tight text-black sm:text-[40px]">
          {title}
        </h1>
        <p className="mt-4 text-[15px] xl:leading-6 tracking-[-4%] leading-120 font-light max-w-131.25 w-full text-light-emerald sm:text-[20px]">
          Monitor and manage waste collection operations in real-time.
        </p>
      </div>
      <div className="flex max-w-78.25 w-full shrink-0 gap-4 whitespace-nowrap min-[375px]:flex-nowrap flex-wrap">
        <button
          type="button"
          className="group relative isolate flex h-12.5 w-full min-[375px]:max-w-40.5 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-gg1 px-6 text-[16px] font-medium text-white shadow-[0_0_0_rgba(34,197,94,0)] transition-all duration-500 hover:shadow-[0_0_24px_rgba(34,197,94,0.4)] md:h-14 focus-ring"
        >
          <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-bright-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150" />

          <span className="absolute inset-0 z-0 translate-x-[-150%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-[150%]" />

          <span className="relative z-10 flex items-center gap-2">
            <Icons icon="plus" />
            Add Project
          </span>
        </button>
        <button
          type="button"
          className="group relative isolate flex h-12.5 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dark-green bg-white px-6 text-[16px] font-medium text-dark-green transition-shadow duration-500 hover:shadow-[0_0_20px_rgba(21,82,52,0.3)] min-[375px]:max-w-33.75 md:h-14 focus-ring"
        >
          <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-dark-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150" />

          <span className="absolute inset-0 z-0 translate-x-[-150%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-[150%]" />

          <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
            Import Data
          </span>
        </button>
      </div>
    </div>
  );
};

export default DashHeader;
