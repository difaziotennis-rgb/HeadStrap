import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Tennis" };

const BLOCKS = [
  { title: "Learn the game", copy: "Welcome to Tennis, 2.5 skills, and live-ball classes for adults coming back or starting fresh." },
  { title: "Play more points", copy: "3.0 and 3.5 point play, doubles labs, serve work, and cardio mornings before the workday." },
  { title: "Find a match", copy: "Men's ladder, women's morning social, Friday social, and Sunday club doubles." },
  { title: "Train privately", copy: "One-hour private and semi-private lessons on the indoor courts, year-round." },
];

export default function TennisPage() {
  return (
    <main>
      <section className="relative min-h-[42vh] overflow-hidden bg-[#14211b]">
        <Image src="/erc/tennis.jpg" alt="Indoor tennis" fill priority className="object-cover object-[center_70%] opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] to-transparent" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">Four indoor courts</p>
          <h1 className="mt-2 font-[family-name:var(--font-erc-display)] text-[44px] text-white sm:text-[64px]">Adult tennis</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          Spring tennis is for the player picking up a racquet again, the regular who wants a weekly clinic, and the
          doubles pair looking for a Friday night. Every group has a level, a coach, and a reason to return.
        </p>
        <div className="mt-10 grid gap-px bg-[#d9d1c1] md:grid-cols-2">
          {BLOCKS.map((block) => (
            <div key={block.title} className="bg-[#f7f3ea] p-6">
              <h2 className="font-[family-name:var(--font-erc-display)] text-[28px]">{block.title}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">{block.copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/new/schedule"
            className="border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
          >
            Tennis on the schedule
          </Link>
          <Link href="/new/lessons" className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
            Private lessons
          </Link>
        </div>
      </section>
    </main>
  );
}
