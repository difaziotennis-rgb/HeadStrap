import type { Metadata } from "next";
import { PageIntro } from "../PageIntro";
import { HireForm } from "./HireForm";

export const metadata: Metadata = { title: "Private hire" };

export default function HirePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Private hire"
        title="A court for the evening."
        copy="One court, two courts, the four tennis courts, or the whole club. A birthday, a company night, or a gathering that wants the building."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="grid gap-px bg-[#d9d1c1] sm:grid-cols-2">
          {[
            { title: "One court", copy: "A single tennis or pickleball court, held for the group." },
            { title: "Two courts", copy: "Room for two games at once, with the lounge nearby." },
            { title: "Four courts", copy: "The tennis side, or the pickleball side, kept for the evening." },
            { title: "The whole club", copy: "Both sides of the building, the lounge, and the gallery." },
          ].map((item) => (
            <div key={item.title} className="bg-[#f7f3ea] p-5">
              <h2 className="font-[family-name:var(--font-erc-display)] text-[24px]">{item.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#4d5a52]">{item.copy}</p>
            </div>
          ))}
        </div>
        <HireForm />
      </div>
    </main>
  );
}
