"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { CLUB, NAV } from "./club";
import { Mark } from "./Mark";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-[#14211b] px-4 py-2 text-center text-[10px] uppercase tracking-[0.28em] text-[#d8c7a2]">
        Design prototype · Spring 2027
      </div>
      <header className="sticky top-0 z-40 border-b border-[#d9d1c1] bg-[#f4f0e6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/new" className="flex min-w-0 items-center gap-3 text-[#14211b]" onClick={() => setOpen(false)}>
            <Mark className="h-11 w-11 shrink-0" />
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#6d7a70]">Great Marsh · Ellington</span>
              <span className="block font-[family-name:var(--font-erc-display)] text-[18px] leading-[1.2] sm:text-[20px]">
                {CLUB.name}
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-5 lg:flex">
            {NAV.filter((item) => item.href !== "/new/book").map((item) => {
              const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] tracking-wide ${
                    active ? "text-[#14211b]" : "text-[#5b675f] hover:text-[#14211b]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/new/member"
              className={`text-[13px] tracking-wide ${
                pathname === "/new/member" ? "text-[#14211b]" : "text-[#5b675f] hover:text-[#14211b]"
              }`}
            >
              Members
            </Link>
            <Link
              href="/new/book"
              className="border border-[#14211b] bg-[#14211b] px-4 py-2 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6] hover:bg-[#1c3328]"
            >
              Book a court
            </Link>
          </nav>
          <button
            type="button"
            className="p-2 text-[#14211b] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-[#d9d1c1] px-4 py-3 lg:hidden">
            <div className="flex flex-col">
              <Link href="/new" onClick={() => setOpen(false)} className="border-b border-[#e6dfd0] py-3 text-[15px]">
                Home
              </Link>
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-[#e6dfd0] py-3 text-[15px] text-[#14211b]"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/new/member" onClick={() => setOpen(false)} className="border-b border-[#e6dfd0] py-3 text-[15px]">
                Members
              </Link>
              <Link href="/new/intro" onClick={() => setOpen(false)} className="border-b border-[#e6dfd0] py-3 text-[15px]">
                A first visit
              </Link>
              <Link href="/new/facilities" onClick={() => setOpen(false)} className="border-b border-[#e6dfd0] py-3 text-[15px]">
                Facilities
              </Link>
              <Link href="/new/visit" onClick={() => setOpen(false)} className="py-3 text-[15px]">
                Visit
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
