import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../PageIntro";
import { LessonBoard } from "./LessonBoard";

export const metadata: Metadata = { title: "Lessons" };

export default function LessonsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Instruction"
        title="An hour on court"
        copy="A private hour with one of the club professionals."
      />
      <p className="mt-4 max-w-2xl text-[14px] text-[#4d5a52]">
        A first visit is thirty minutes on court, then a walk through the building.{" "}
        <Link href="/new/intro" className="underline">
          Ask for a time
        </Link>
        .
      </p>
      <LessonBoard />
    </main>
  );
}
