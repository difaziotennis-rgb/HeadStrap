import type { Metadata } from "next";
import Image from "next/image";
import { CHAMPIONSHIP_DRAWS, EVENTS } from "../club";
import { PageIntro } from "../PageIntro";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <PageIntro
          kicker="Spring 2027"
          title="The club calendar"
          copy="April opens with a mixer. Friday nights fill in May. Championship week closes the season in June."
        />
      </section>

      <section className="border-y border-[#d9d1c1] bg-[#14211b] text-[#f4f0e6]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">June 8–13</p>
            <h2 className="mt-3 font-[family-name:var(--font-erc-display)] text-[40px] leading-[1.05] tracking-tight sm:text-[56px]">
              Club Championships
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#d5cbb8]">
              The week the draws go up in the lobby. Men’s singles, women’s singles, doubles, and the junior club
              championship. Finals the second weekend of June.
            </p>
            <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {CHAMPIONSHIP_DRAWS.map((draw) => (
                <li key={draw.name} className="py-4">
                  <p className="font-[family-name:var(--font-erc-display)] text-[24px]">{draw.name}</p>
                  <p className="mt-1 text-[14px] text-[#c9bfb0]">{draw.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-[320px] overflow-hidden">
            <Image src="/erc/tennis-wide.jpg" alt="Indoor courts during championship week" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="font-[family-name:var(--font-erc-display)] text-[32px]">The rest of the season</h2>
        <ul className="mt-8 space-y-px bg-[#d9d1c1]">
          {EVENTS.filter((event) => event.title !== "Club Championships").map((event) => (
            <li key={event.title} className="bg-[#f7f3ea] px-5 py-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">{event.date}</p>
              <p className="mt-1 font-[family-name:var(--font-erc-display)] text-[26px]">{event.title}</p>
              <p className="mt-1 text-[14px] text-[#4d5a52]">{event.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
