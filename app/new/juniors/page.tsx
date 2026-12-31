import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JUNIOR_PATH, SPRING_SCHEDULE } from "../club";

export const metadata: Metadata = { title: "Juniors" };

export default function JuniorsPage() {
  const sessions = SPRING_SCHEDULE.filter((s) => s.audience === "junior");
  return (
    <main>
      <section className="relative min-h-[42vh] overflow-hidden bg-[#14211b]">
        <Image src="/erc/tennis-wide.jpg" alt="Junior tennis courts" fill priority className="object-cover object-[center_70%] opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] to-transparent" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">Spring 2027</p>
          <h1 className="mt-2 font-[family-name:var(--font-erc-display)] text-[44px] text-white sm:text-[64px]">
            Junior tennis and pickleball
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          A clear pathway from a first red ball to tournament weeks. Each stage is built so juniors can feel progress,
          find friends, and want to come back after school and on Saturday mornings.
        </p>
        <div className="mt-10 grid gap-px bg-[#d9d1c1] md:grid-cols-5">
          {JUNIOR_PATH.map((step, i) => (
            <div key={step.name} className="bg-[#f7f3ea] p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">0{i + 1}</p>
              <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[22px]">{step.name}</h2>
              <p className="mt-1 text-[12px] text-[#6d7a70]">{step.ages}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#4d5a52]">{step.copy}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-14 font-[family-name:var(--font-erc-display)] text-[32px]">Weekly junior sessions</h2>
        <ul className="mt-5 divide-y divide-[#d9d1c1] border border-[#d9d1c1] bg-[#f7f3ea]">
          {sessions.map((s) => (
            <li key={`${s.day}-${s.start}-${s.name}`} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3">
              <div>
                <p className="text-[14px] font-medium">{s.name}</p>
                <p className="text-[12px] text-[#4d5a52]">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][s.day]} · {s.start} · {s.level}
                </p>
              </div>
              <p className="text-[13px] font-medium">{s.price}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/new/schedule"
          className="mt-8 inline-flex border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
        >
          See the full schedule
        </Link>
      </section>
    </main>
  );
}
