import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "../site";

export const metadata: Metadata = {
  title: "Visit",
  description: "Find Rhinebeck Tennis Club, what to bring, and answers before your first lesson with Derek DiFazio.",
};

const FAQS = [
  {
    q: "Do I need to be a club member?",
    a: "No. Guests can request a private lesson. Club members can save a card on file for easier booking.",
  },
  {
    q: "What should I bring?",
    a: "A racket, court shoes, and water. If you need a racket, say so when you book and we’ll sort it out.",
  },
  {
    q: "Where do I park?",
    a: `Park at ${SITE.club}, ${SITE.address}. The club is tucked off the road — give yourself a few extra minutes the first time.`,
  },
  {
    q: "Are lessons indoors in winter?",
    a: "Yes. Outdoor clay is the home surface in season. The indoor court keeps lessons going when the weather turns.",
  },
  {
    q: "Can I book for my child?",
    a: "Yes. Juniors are welcome. Include the player’s age and level in a text or email if you want a recommendation before the first session.",
  },
  {
    q: "Do you string rackets?",
    a: `Yes. Drop a racket at the club or text ${SITE.phone} for current turnaround.`,
  },
];

export default function VisitPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-[11px] uppercase tracking-[0.18em] text-[#b0a99f]">Visit</p>
      <h1 className="mt-2 font-serif text-[40px] tracking-tight sm:text-[48px]">Rhinebeck Tennis Club</h1>
      <p className="mt-4 text-[16px] leading-relaxed text-[#6b665e]">
        A boutique club with five outdoor Har-Tru courts and one indoor court. Lessons with Derek happen here, year-round.
      </p>

      <div className="mt-8 rounded-2xl border border-[#e8e5df] bg-white p-6">
        <p className="text-[10px] uppercase tracking-[0.14em] text-[#b0a99f]">Address</p>
        <p className="mt-2 text-[18px] font-medium">
          {SITE.address}
          <br />
          {SITE.city}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#1a1a1a] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#2a2a2a]"
          >
            Open in Maps
          </a>
          <a
            href={SITE.phoneHref}
            className="rounded-full border border-[#e8e5df] px-5 py-2.5 text-[13px] font-medium hover:bg-[#f0ede8]"
          >
            Call or text {SITE.phone}
          </a>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-[28px] tracking-tight">Before you come</h2>
        <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-[#4a453e]">
          <li>Arrive a few minutes early so you can find the courts and warm up.</li>
          <li>Clay shoes are best outdoors. Regular tennis shoes are fine indoors.</li>
          <li>If weather closes the outdoor courts, we’ll move indoors or reschedule.</li>
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[28px] tracking-tight">Questions</h2>
        <div className="mt-5 divide-y divide-[#e8e5df] rounded-2xl border border-[#e8e5df] bg-white">
          {FAQS.map((item) => (
            <div key={item.q} className="px-5 py-4">
              <p className="text-[15px] font-medium">{item.q}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#6b665e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[28px] tracking-tight">Contact</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#6b665e]">
          The fastest way to reach Derek is a text. Email works too.
        </p>
        <div className="mt-5 flex flex-col gap-2 text-[15px]">
          <a href={SITE.phoneHref} className="font-medium hover:underline">
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="font-medium hover:underline">
            {SITE.email}
          </a>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
            {SITE.instagram}
          </a>
        </div>
        <Link
          href="/new/book"
          className="mt-8 inline-flex rounded-full bg-[#1a1a1a] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#2a2a2a]"
        >
          Book a lesson
        </Link>
      </section>
    </main>
  );
}
