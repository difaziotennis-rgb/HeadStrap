import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../PageIntro";
import { IntroForm } from "./IntroForm";

export const metadata: Metadata = { title: "A first visit" };

export default function IntroPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="A first visit"
        title="Thirty minutes, then the building."
        copy="A complimentary half hour on court, and a walk through the club. Court shoes. A racquet or paddle from the desk if you need one."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          {[
            {
              title: "On court",
              copy: "Thirty minutes with a pro. A first rally, or a look at the game you already play.",
            },
            {
              title: "The walk",
              copy: "Tennis on one side, pickleball on the other, the lobby, the lounge, and the gallery.",
            },
            {
              title: "After",
              copy: "Welcome to Tennis on Monday night, or beginner tennis on the weekend, if you want a next hour.",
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
