import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "../PageIntro";

export const metadata: Metadata = { title: "Private lessons" };

export default function LessonsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <PageIntro
            kicker="Instruction"
            title="An hour on court"
            copy="Tennis or pickleball. A serve, a third shot, a pattern that shows up again in Thursday’s clinic."
          />
          <div className="mt-8 grid gap-px bg-[#d9d1c1] sm:grid-cols-2">
            {[
              { label: "Private tennis", value: "From $85 member · $105 non-member" },
              { label: "Private pickleball", value: "From $75 member · $95 non-member" },
              { label: "Semi-private", value: "Two players, one court" },
              { label: "Junior privates", value: "Pathway placement included" },
            ].map((item) => (
              <div key={item.label} className="bg-[#f7f3ea] p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6d7a70]">{item.label}</p>
                <p className="mt-1 text-[16px] font-medium">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[13px] text-[#4d5a52]">Lesson rates on this page are prototype figures for the redesign.</p>
          <Link
            href="/new/visit"
            className="mt-6 inline-flex border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
          >
            Request a lesson
          </Link>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src="/erc/proshop.jpg" alt="Demo racquets at the club" fill className="object-cover" />
        </div>
      </div>
    </main>
  );
}
