import type { Metadata } from "next";
import { PageIntro } from "../PageIntro";
import { BookBoard } from "./BookBoard";

export const metadata: Metadata = { title: "Book a court" };

export default function BookPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Courts"
        title="Book a court"
        copy="Tennis or pickleball, then an open hour. Member rates first: $25 prime / $18 non-prime. Non-member $45. This screen is a design mock and does not hold a real court."
      />
      <div className="mt-8">
        <BookBoard />
      </div>
    </main>
  );
}
