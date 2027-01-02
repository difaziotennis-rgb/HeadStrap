import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Pickleball" };

export default function PickleballPage() {
  return (
    <main>
      <section className="relative min-h-[42vh] overflow-hidden bg-[#14211b]">
        <Image src="/erc/pickleball-wide.jpg" alt="Indoor pickleball" fill priority className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] to-transparent" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">Four dedicated courts</p>
          <h1 className="mt-2 font-[family-name:var(--font-erc-display)] text-[44px] text-white sm:text-[64px]">Sunrise to league night</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          Open play at sunrise, and again at noon. Weekend mornings start with a clinic at eight, then open play at
          nine. A beginner clinic Monday night. League on Wednesday. A mixer Friday after tennis. Juniors play after
          school on the same campus.
        </p>
        <div className="mt-10 grid gap-px bg-[#d9d1c1] md:grid-cols-2">
          {[
            { title: "Open play", copy: "Sunrise, midday, and late sessions. Weekend open play starts at nine. $10, $12 non-member." },
            { title: "Clinics", copy: "Weekend clinic at eight. Beginner through 4.0: dinking, resets, live ball, and doubles strategy." },
            { title: "League night", copy: "Wednesday league for 3.0+ players, plus weekend round robins and a Memorial Day classic." },
            { title: "Juniors and families", copy: "After-school pathway, a Saturday family hour at 2:00, then junior pickleball at 3:30." },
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
            $25 prime / $18 non-prime per court, per hour. Non-member $45. Year-round members play with no court fees
            May 1 – September 30.
          </p>
        </div>
        <Link
          href="/new/schedule"
          className="mt-8 inline-flex border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
        >
          Pickleball on the schedule
        </Link>
      </section>
    </main>
  );
}
