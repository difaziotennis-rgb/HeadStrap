import type { Metadata } from "next";
import { PageIntro } from "../PageIntro";
import { LessonBoard } from "./LessonBoard";

export const metadata: Metadata = { title: "Lessons" };

export default function LessonsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Instruction"
        title="Private lessons"
        copy="An hour with Derek, Nick, or one of the club professionals."
      />
      <LessonBoard />
    </main>
  );
}
