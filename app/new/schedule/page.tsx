import type { Metadata } from "next";
import Link from "next/link";
import { CLUB } from "../club";
import { PageIntro } from "../PageIntro";
import { ScheduleBoard } from "./ScheduleBoard";

export const metadata: Metadata = { title: "Spring schedule" };

export default function SchedulePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker={CLUB.season}
        title="The spring week"
        copy={`${CLUB.seasonDates}. Weekend mornings: cardio and a pickleball clinic at eight, adult clinic and pickleball open play at nine, beginner tennis at 10:30. Saturday juniors follow back to back.`}
      />
      <div className="mt-10">
        <ScheduleBoard />
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/new/membership"
          className="border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
        >
          Join for member rates
        </Link>
        <Link href="/new/book" className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
          Book a court
        </Link>
      </div>
    </main>
  );
}
