"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV, SITE } from "./site";

export function NewNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onBook = pathname === "/new/book";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e8e5df] bg-[#faf9f7]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href="/new" className="min-w-0" onClick={() => setOpen(false)}>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#b0a99f]">{SITE.name}</p>
            <p className="truncate text-[15px] font-medium tracking-tight text-[#1a1a1a]">{SITE.club}</p>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.filter((item) => item.href !== "/new/book").map((item) => {
              const active =
                item.href === "/new" ? pathname === "/new" : pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    active ? "bg-[#1a1a1a] text-white" : "text-[#6b665e] hover:bg-[#f0ede8] hover:text-[#1a1a1a]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/new/book"
              className="ml-2 rounded-full bg-[#1a1a1a] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2a2a2a]"
            >
              Book a lesson
            </Link>
          </nav>

          <button
            type="button"
            className="rounded-lg p-2 text-[#1a1a1a] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-[#e8e5df] px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-[15px] text-[#1a1a1a] hover:bg-[#f0ede8]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {!onBook && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e8e5df] bg-[#faf9f7]/95 p-3 backdrop-blur md:hidden">
          <Link
            href="/new/book"
            className="flex w-full items-center justify-center rounded-full bg-[#1a1a1a] py-3 text-[14px] font-medium text-white"
          >
            Book a lesson
          </Link>
        </div>
      )}
    </>
  );
}
