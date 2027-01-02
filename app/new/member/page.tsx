import type { Metadata } from "next";
import { PageIntro } from "../PageIntro";
import { MemberPortal } from "./MemberPortal";

export const metadata: Metadata = { title: "Members" };

export default function MemberPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Members"
        title="Your hours at the club."
        copy="Sign in to see the membership, the court rate, and the bookings already on the record."
      />
      <div className="mt-10">
        <MemberPortal />
      </div>
    </main>
  );
}
