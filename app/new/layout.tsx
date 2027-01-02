import type { Metadata } from "next";
import Link from "next/link";
import { Newsreader, Outfit } from "next/font/google";
import { Nav } from "./Nav";
import { Mark } from "./Mark";
import { CLUB } from "./club";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-erc-display",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-erc-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Ellington Racquet Club · Indoor tennis & pickleball",
    template: "%s · Ellington Racquet Club",
  },
  description:
    "Indoor tennis and pickleball on Lower Butcher Road, Ellington. Open daily, 7:30 AM to 10:00 PM.",
};

export default function ClubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${display.variable} ${sans.variable} min-h-screen bg-[#f4f0e6] font-[family-name:var(--font-erc-sans)] text-[#14211b]`}
    >
      <Nav />
      {children}
      <footer className="border-t border-[#d9d1c1] bg-[#14211b] text-[#e7dfd0]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-4 sm:px-6">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3 text-[#d8c7a2]">
              <Mark className="h-12 w-12" />
              <p className="font-[family-name:var(--font-erc-display)] text-[26px] leading-[1.2] text-white">{CLUB.name}</p>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#c9bfb0]">
              Indoor tennis and pickleball on Lower Butcher Road. Open daily, 7:30 AM to 10:00 PM. See you on court.
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8fa396]">Club</p>
            <div className="mt-3 flex flex-col gap-2 text-[13px]">
              <Link href="/new/now" className="hover:text-white">
                Right now
              </Link>
              <Link href="/new/intro" className="hover:text-white">
                A first visit
              </Link>
              <Link href="/new/member" className="hover:text-white">
                Members
              </Link>
              <Link href="/new/hire" className="hover:text-white">
                Private hire
              </Link>
              <Link href="/new/facilities" className="hover:text-white">
                Facilities
              </Link>
              <Link href="/new/lessons" className="hover:text-white">
                Private lessons
              </Link>
              <Link href="/new/events" className="hover:text-white">
                Events
              </Link>
              <Link href="/new/about" className="hover:text-white">
                About
              </Link>
              <Link href="/new/visit" className="hover:text-white">
                Visit
              </Link>
            </div>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8fa396]">Visit</p>
            <a href={CLUB.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 block text-[13px] hover:text-white">
              {CLUB.address}
              <br />
              {CLUB.city}
            </a>
            <a href={CLUB.phoneHref} className="mt-2 block text-[13px] hover:text-white">
              {CLUB.phone}
            </a>
            <a href={`mailto:${CLUB.email}`} className="mt-1 block text-[13px] hover:text-white">
              {CLUB.email}
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-[11px] tracking-wide text-[#8fa396]">
          Design prototype · not the live club site
        </div>
      </footer>
    </div>
  );
}
