import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "../site";

export const metadata: Metadata = {
  title: "Private lessons",
  description: "60-minute private tennis lessons with Derek DiFazio at Rhinebeck Tennis Club.",
};

export default function LessonsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-[11px] uppercase tracking-[0.18em] text-[#b0a99f]">Lessons</p>
      <h1 className="mt-2 font-serif text-[40px] tracking-tight sm:text-[48px]">Private lessons</h1>
      <p className="mt-4 text-[16px] leading-relaxed text-[#6b665e]">
        One hour on court with Derek. The session is built around your game: what you want to feel more comfortable
        doing, and what actually shows up when you play.
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {[
          { label: "Length", value: `${SITE.lessonMinutes} minutes` },
          { label: "Rate", value: `$${SITE.lessonRate}` },
          { label: "Place", value: SITE.club },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-[#e8e5df] bg-white px-4 py-4">
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#b0a99f]">{item.label}</p>
            <p className="mt-1 text-[16px] font-medium">{item.value}</p>
          </div>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-[28px] tracking-tight">What a lesson covers</h2>
        <ul className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#4a453e]">
          <li>
            <span className="font-medium text-[#1a1a1a]">A clear focus.</span> We pick one or two things that will change
            how you play, then work them until they hold up in live ball.
          </li>
          <li>
            <span className="font-medium text-[#1a1a1a]">Movement first.</span> Footwork and recovery decide most points
            before the racket even comes through.
          </li>
          <li>
            <span className="font-medium text-[#1a1a1a]">Patterns you can use.</span> Serve, return, and the next ball —
            singles or doubles — so practice looks like a match.
          </li>
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[28px] tracking-tight">How booking works</h2>
        <ol className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#4a453e]">
          <li>
            <span className="font-medium text-[#1a1a1a]">1. Choose a time</span> on the calendar.
          </li>
          <li>
            <span className="font-medium text-[#1a1a1a]">2. Send the request</span> with your name and email.
          </li>
          <li>
            <span className="font-medium text-[#1a1a1a]">3. Wait for confirmation.</span> You’ll get an email once the
            lesson is accepted.
          </li>
          <li>
            <span className="font-medium text-[#1a1a1a]">4. Members with a card on file</span> are charged the morning
            after the lesson. No pending charges sit on the account beforehand.
          </li>
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[28px] tracking-tight">Cancellation</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[#6b665e]">
          Please cancel at least {SITE.cancelHours} hours before the lesson. Use the link in your confirmation email, or
          call or text {SITE.phone}.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-[#e8e5df] bg-white p-6 sm:p-8">
        <h2 className="font-serif text-[28px] tracking-tight">Ready to get on court?</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#6b665e]">
          If you don’t see a time that works, text {SITE.phone} or email {SITE.email}.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/new/book"
            className="rounded-full bg-[#1a1a1a] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#2a2a2a]"
          >
            Book a lesson
          </Link>
          <Link
            href="/become-a-member"
            className="rounded-full border border-[#e8e5df] px-5 py-3 text-[14px] font-medium hover:bg-[#f0ede8]"
          >
            Save a card on file
          </Link>
        </div>
      </section>
    </main>
  );
}
