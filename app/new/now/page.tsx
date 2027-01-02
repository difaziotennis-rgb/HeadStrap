import type { Metadata } from "next";
import { PageIntro } from "../PageIntro";
import { LiveBoard } from "./LiveBoard";

export const metadata: Metadata = { title: "Right now" };

export default function NowPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="The building"
        title="Right now"
        copy="Each court, this hour. In play, or open to book."
      />
      <div className="mt-10">
        <LiveBoard />
      </div>
    </main>
  );
}
