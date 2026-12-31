import type { Metadata } from "next";
import { EVENTS } from "../club";
import { PageIntro } from "../PageIntro";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Spring 2027"
        title="Events"
        copy="Mixers, junior nights, and championships are the evenings that make a club feel like a club. Come for the matches. Stay for the people."
      />
      <ul className="mt-10 space-y-px bg-[#d9d1c1]">
        {EVENTS.map((event) => (
          <li key={event.title} className="bg-[#f7f3ea] px-5 py-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">{event.date}</p>
            <p className="mt-1 font-[family-name:var(--font-erc-display)] text-[26px]">{event.title}</p>
            <p className="mt-1 text-[14px] text-[#4d5a52]">{event.detail}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
