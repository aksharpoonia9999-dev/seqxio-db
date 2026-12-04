"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icons from "./Icons";
import { menu, general } from "./navItems";

const NavItem = ({ label, icon, href, badge, active, onClose }) => {
  const className = `focus-ring flex w-full items-center gap-3 rounded-10 py-1.25 text-left text-[20px] xl:leading-6 leading-100 transition-colors hover:text-dark-green ${
    active ? "font-medium text-black" : "text-light-emerald"
  }`;
  const content = (
    <>
      <span
        className={`flex h-6.5 w-6.5 shrink-0 items-center justify-center ${
          active ? "text-dark-green" : ""
        }`}
      >
        <Icons icon={icon} />
      </span>
      <span>{label}</span>
      {badge && (
        <span className="ml-auto rounded-5 bg-dark-green text-[10px] max-w-7 w-full h-5.75 flex items-center justify-center font-medium leading-100 text-white">
          {badge}
        </span>
      )}
    </>
  );

  return (
    <li className="relative">
      {href ? (
        <Link
          href={href}
          onClick={onClose}
          aria-current={active ? "page" : undefined}
          className={className}
        >
          {content}
        </Link>
      ) : (
        <button
          type="button"
          onClick={onClose}
          className={`${className} cursor-pointer`}
        >
          {content}
        </button>
      )}
    </li>
  );
};

const SideBar = ({ open, onClose }) => {
  const pathname = usePathname();
  const navRef = useRef(null);
  const [indicatorTop, setIndicatorTop] = useState(null);
  const [animate, setAnimate] = useState(false);

  const isActive = (href) =>
    href && (pathname === href || pathname.startsWith(href + "/"));

  useLayoutEffect(() => {
    const place = () => {
      const li = navRef.current
        ?.querySelector('[aria-current="page"]')
        ?.closest("li");
      setIndicatorTop(li ? li.offsetTop + li.offsetHeight / 2 : null);
    };
    place();
    const raf = requestAnimationFrame(() => setAnimate(true));
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", place);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const mq = window.matchMedia("(max-width: 1023px)");
    const originalOverflow = document.body.style.overflow;

    const applyLock = () => {
      document.body.style.overflow = mq.matches ? "hidden" : originalOverflow;
    };

    applyLock();
    mq.addEventListener("change", applyLock);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      mq.removeEventListener("change", applyLock);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden overscroll-contain touch-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-66! shrink-0 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex-col overflow-y-auto overscroll-contain bg-custom-gray p-6 transition-transform duration-300 lg:sticky lg:top-4 lg:z-20 lg:h-[calc(100dvh-2rem)] lg:w-(--sidebar-width) lg:translate-x-0 lg:rounded-30 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="focus-ring absolute right-4 top-4 rounded-full p-1 text-dark-green lg:hidden"
        >
          <Icons icon="close" />
        </button>

        <Link href="/dashboard">
          <Image
            src="/assets/images/webp/logo.webp"
            alt="Seqxio"
            width={180}
            height={63}
            priority
            className="h-auto w-45 mt-4"
          />
        </Link>

        <nav
          ref={navRef}
          className="relative mt-22.5 flex flex-1 flex-col"
          aria-label="Main"
        >
          {indicatorTop !== null && (
            <span
              aria-hidden="true"
              style={{ top: indicatorTop }}
              className={`pointer-events-none absolute -left-5.5 h-10 w-2.25 -translate-y-1/2 rounded-r-full bg-gg1 ${
                animate ? "transition-[top] duration-300 ease-out" : ""
              }`}
            />
          )}
          <p className="mb-3 text-base xl:leading-6 leading-120 text-light-emerald">
            MENU
          </p>
          <ul className="flex flex-col gap-1.5">
            {menu.map((item) => (
              <NavItem
                key={item.label}
                {...item}
                active={isActive(item.href)}
                onClose={onClose}
              />
            ))}
          </ul>

          <p className="mb-3 mt-17.5 text-base xl:leading-6 leading-120 text-light-emerald">
            GENERAL
          </p>
          <ul className="flex flex-col gap-1.5">
            {general.map((item) => (
              <NavItem
                key={item.label}
                {...item}
                active={isActive(item.href)}
                onClose={onClose}
              />
            ))}
          </ul>
        </nav>

        <div className="mt-8 sidebar-download rounded-15 bg-black max-w-54 w-full bg-cover bg-center p-4 text-white">
          <Icons icon="gearCircle" className="h-6 w-6 text-white" />
          <p className="mt-2 text-[17px] leading-120 font-light">
            <span className="font-semibold">Download</span> our
            <br />
            Mobile App
          </p>
          <p className="mt-2 text-[13px] leading-100 text-white">
            Stay on track.
          </p>
          <button
            type="button"
            className="group relative isolate mt-4 h-9.5 w-full cursor-pointer overflow-hidden rounded-full bg-dark-green text-[14px] font-medium text-white shadow-[0_0_0_rgba(25,174,26,0)] transition-all duration-500 hover:shadow-[0_0_20px_rgba(25,174,26,0.45)] focus-ring"
          >
            <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-bright-green transition-transform duration-500 ease-out group-hover:scale-150" />

            <span className="absolute inset-0 z-0 translate-x-[-150%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-[150%]" />

            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
              Download
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default SideBar;
