import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COURT_RATES } from "../club";
import { PlayList } from "./PlayList";

export const metadata: Metadata = { title: "Tennis" };

const BLOCKS = [
  { title: "A first class", copy: "Welcome to Tennis on Monday night. Beginner tennis Saturday and Sunday at 10:30." },
  { title: "Clinics", copy: "Weekday clinics at nine and 10:30, including ladies clinics. The weekend adult clinic is at nine, rallyability required." },
  { title: "Match play", copy: "The men’s ladder, ladies doubles on Tuesday, the women’s social, Friday doubles, and Sunday club night." },
  { title: "Private lessons", copy: "An hour with one of the club professionals." },
];

export default function TennisPage() {
  return (
    <main>
      <section className="relative min-h-[42vh] overflow-hidden bg-[#14211b]">
        <Image src="/erc/tennis.jpg" alt="Indoor tennis" fill priority className="object-cover object-[center_70%] opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] to-transparent" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">Four indoor courts</p>
          <h1 className="mt-2 font-[family-name:var(--font-erc-display)] text-[44px] text-white sm:text-[64px]">Tennis</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          Monday night is a first class. The weekend opens with cardio at eight and the adult clinic at nine.
        </p>
        <div className="mt-10 grid gap-px bg-[#d9d1c1] md:grid-cols-2">
          {BLOCKS.map((block) => (
            <div key={block.title} className="bg-[#f7f3ea] p-6">
              <h2 className="font-[family-name:var(--font-erc-display)] text-[28px]">{block.title}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">{block.copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 border border-[#d9d1c1] bg-[#ebe4d4] p-6">
          <h2 className="font-[family-name:var(--font-erc-display)] text-[28px]">Court rates</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">
            {COURT_RATES.tennis.member} per court, per hour. Non-member {COURT_RATES.tennis.guest}. One rate, all day.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/new/schedule"
            className="border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
          >
            The schedule
          </Link>
          <Link href="/new/lessons" className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
            Private lessons
          </Link>
          <Link href="/new/intro" className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
            A first visit
          </Link>
        </div>
        <PlayList />
      </section>
    </main>
  );
}
