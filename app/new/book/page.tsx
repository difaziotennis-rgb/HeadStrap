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
        copy="Choose tennis or pickleball, pick an open hour, and preview a reservation. Members book further ahead and play at member rates. This screen is a design mock and does not hold a real court."
      />
      <div className="mt-8">
        <BookBoard />
      </div>
    </main>
  );
}
