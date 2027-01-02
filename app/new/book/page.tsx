import type { Metadata } from "next";
import { COURT_RATES } from "../club";
import { PageIntro } from "../PageIntro";
import { BookBoard } from "./BookBoard";

export const metadata: Metadata = { title: "Book a court" };

export default function BookPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Courts"
        title="Book a court"
        copy={`Tennis ${COURT_RATES.tennis.member}, ${COURT_RATES.tennis.guest} non-member. Pickleball ${COURT_RATES.pickleball.member}, ${COURT_RATES.pickleball.guest} non-member. One rate, all day.`}
      />
      <div className="mt-8">
        <BookBoard />
      </div>
    </main>
  );
}
