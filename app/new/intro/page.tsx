import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../PageIntro";
import { IntroForm } from "./IntroForm";

export const metadata: Metadata = { title: "A first visit" };

export default function IntroPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="The club"
        title="A first visit"
        copy="Thirty complimentary minutes on court, then a tour of the club. Court shoes required."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          {[
            {
              title: "On court",
              copy: "Thirty minutes with a professional. A first rally, or the game you already play.",
            },
            {
              title: "The tour",
              copy: "The courts, the lobby, the lounge, and the gallery.",
            },
            {
              title: "After",
              copy: "Welcome to Tennis on Monday, or beginner tennis on the weekend.",
            },
          ].map((item) => (
            <div key={item.title} className="border-b border-[#e6dfd0] pb-5">
              <h2 className="font-[family-name:var(--font-erc-display)] text-[26px]">{item.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4d5a52]">{item.copy}</p>
            </div>
          ))}
          <p className="text-[14px] text-[#4d5a52]">
            Borrowing a racquet or paddle is $5.{" "}
            <Link href="/new/visit" className="underline">
              The desk
            </Link>
          </p>
        </div>
        <IntroForm />
      </div>
    </main>
  );
}
