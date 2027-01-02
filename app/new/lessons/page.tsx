import type { Metadata } from "next";
import { PageIntro } from "../PageIntro";
import { LessonBoard } from "./LessonBoard";

export const metadata: Metadata = { title: "Lessons" };

export default function LessonsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Instruction"
        title="An hour on court"
        copy="Two professionals. Derek by request. Nick on the hours listed below."
      />
      <LessonBoard />
    </main>
  );
}
