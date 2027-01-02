import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COURT_RATES } from "../club";

export const metadata: Metadata = { title: "Pickleball" };

export default function PickleballPage() {
  return (
    <main>
      <section className="relative min-h-[42vh] overflow-hidden bg-[#14211b]">
        <Image src="/erc/pickleball-wide.jpg" alt="Indoor pickleball" fill priority className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] to-transparent" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">Four dedicated courts</p>
          <h1 className="mt-2 font-[family-name:var(--font-erc-display)] text-[44px] text-white sm:text-[64px]">Pickleball</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          Open play from 7:30, and again at noon. Weekend mornings begin with a clinic at eight. League is Wednesday.
          Friday closes with a mixer after tennis.
        </p>
        <div className="mt-10 grid gap-px bg-[#d9d1c1] md:grid-cols-2">
          {[
            { title: "Open play", copy: "Morning, midday, and evening. Weekend open play starts at nine. $4, $5 non-member." },
            { title: "Clinics", copy: "A weekend clinic at eight. Beginner through 4.0." },
            { title: "League", copy: "Wednesday league for 3.0 and above, with round robins on the weekend." },
            { title: "Juniors and families", copy: "After school during the week. Saturday family hour at 2:00." },
          ].map((block) => (
            <div key={block.title} className="bg-[#f7f3ea] p-6">
              <h2 className="font-[family-name:var(--font-erc-display)] text-[28px]">{block.title}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">{block.copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 border border-[#d9d1c1] bg-[#ebe4d4] p-6">
          <h2 className="font-[family-name:var(--font-erc-display)] text-[28px]">Court rates</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">
            {COURT_RATES.pickleball.member} per court, per hour. Non-member {COURT_RATES.pickleball.guest}. One rate, all
            day.
          </p>
        </div>
        <Link
          href="/new/schedule"
          className="mt-8 inline-flex border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
        >
          The schedule
        </Link>
      </section>
    </main>
  );
}
