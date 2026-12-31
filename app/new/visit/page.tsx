import type { Metadata } from "next";
import { CLUB } from "../club";
import { PageIntro } from "../PageIntro";

export const metadata: Metadata = { title: "Visit" };

export default function VisitPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Visit"
        title="Come see the club"
        copy="First visits are welcome. Walk the courts, meet the desk, and we will help you find a clinic, a court, or a social at your level."
      />
      <div className="mt-8 border border-[#d9d1c1] bg-[#f7f3ea] p-6">
        <p className="text-[18px] font-medium">
          {CLUB.address}
          <br />
          {CLUB.city}
        </p>
        <p className="mt-3 text-[14px] text-[#4d5a52]">Proposed spring hours: {CLUB.hours}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={CLUB.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#14211b] bg-[#14211b] px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] text-[#f4f0e6]"
          >
            Open in Maps
          </a>
          <a href={CLUB.phoneHref} className="border border-[#14211b] px-5 py-2.5 text-[12px] uppercase tracking-[0.14em]">
            {CLUB.phone}
          </a>
        </div>
      </div>
      <div className="mt-8 space-y-3 text-[15px] leading-relaxed text-[#2c3831]">
        <p>
          <a href={`mailto:${CLUB.email}`} className="font-medium hover:underline">
            {CLUB.email}
          </a>
        </p>
        <p>Court shoes required. Racquet and paddle rental available at the desk.</p>
        <p>This visit page is part of the design prototype. Messages are not sent from here.</p>
      </div>
    </main>
  );
}
