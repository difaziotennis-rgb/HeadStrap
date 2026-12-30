import Image from "next/image";
import Link from "next/link";
import { NextOpenings } from "./NextOpenings";
import { SITE } from "./site";

export default function NewHomePage() {
  return (
    <main>
      <section className="relative min-h-[78vh] overflow-hidden bg-[#1a1a1a]">
        <Image
          src="/derek-bio.png"
          alt="Derek DiFazio coaching on court"
          fill
          priority
          className="object-cover object-[center_18%] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/25" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/70">
            {SITE.club} · Hudson Valley
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[40px] leading-[1.05] tracking-tight text-white sm:text-[64px]">
            Private tennis lessons with Derek DiFazio
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/80 sm:text-[18px]">
            Year-round coaching on clay and indoor courts in Rhinebeck. Beginners, juniors, and serious club players.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/new/book"
              className="rounded-full bg-white px-5 py-3 text-[14px] font-medium text-[#1a1a1a] hover:bg-[#f5f3ef]"
            >
              Book a lesson
            </Link>
            <Link
              href="/new/lessons"
              className="rounded-full border border-white/30 px-5 py-3 text-[14px] font-medium text-white hover:bg-white/10"
            >
              How lessons work
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e8e5df] bg-[#faf9f7]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#b0a99f]">Session</p>
            <p className="mt-1 text-[18px] font-medium">{SITE.lessonMinutes} minutes</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#b0a99f]">Private lesson</p>
            <p className="mt-1 text-[18px] font-medium">${SITE.lessonRate}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#b0a99f]">Where</p>
            <p className="mt-1 text-[18px] font-medium">Clay outdoors · indoor year-round</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#b0a99f]">Open times</p>
            <h2 className="mt-2 font-serif text-[32px] tracking-tight sm:text-[40px]">Next lessons on the calendar</h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#6b665e]">
              Choose an open hour, or reach out if you need a different time. You’ll get a confirmation once the lesson
              is accepted.
            </p>
            <div className="mt-6">
              <NextOpenings />
            </div>
            <Link href="/new/book" className="mt-5 inline-flex text-[13px] font-medium text-[#1a1a1a] hover:underline">
              Open the full calendar →
            </Link>
          </div>
          <blockquote className="rounded-2xl border border-[#e8e5df] bg-white p-7 sm:p-8">
            <p className="font-serif text-[26px] leading-snug tracking-tight text-[#1a1a1a] sm:text-[30px]">
              Movement is medicine.
              <span className="mt-1 block text-[#8a8477]">Play is essential.</span>
            </p>
            <p className="mt-6 text-[14px] leading-relaxed text-[#6b665e]">
              Lessons are built around how you actually play — footwork, patterns, and the habits that hold up in a real
              point.
            </p>
          </blockquote>
        </div>
      </section>

      <section className="bg-[#1a1a1a] text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/45">Who I coach</p>
          <h2 className="mt-2 max-w-2xl font-serif text-[32px] tracking-tight sm:text-[40px]">
            From a first rally to college and tournament tennis
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Adults",
                body: "Newer players, returning players, and club competitors who want cleaner strokes, better movement, and a clearer plan on court.",
              },
              {
                title: "Juniors",
                body: "Foundations, match play, and the habits that matter as juniors move from local tennis toward high school and college.",
              },
              {
                title: "Serious players",
                body: "Doubles patterns, serve-plus-one, and point construction for players who already compete and want the next level.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-[18px] font-medium">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/70">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#e8e5df]">
            <Image
              src="/derek-bio.png"
              alt="Derek DiFazio on court at a tennis facility"
              fill
              className="object-cover object-[center_15%]"
            />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#b0a99f]">Your coach</p>
            <h2 className="mt-2 font-serif text-[32px] tracking-tight sm:text-[40px]">{SITE.coach}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#6b665e]">
              A native New Yorker with more than 15 years of coaching, from first-time players to Division I and
              professional tennis. National doubles champion as a junior and as an adult. Ranked as high as #1 in New York
              and the Eastern Section. Played #1 singles and doubles at Clemson, with a top-25 ITA ranking and an ATP
              singles ranking.
            </p>
            <Link href="/new/about" className="mt-6 inline-flex text-[13px] font-medium hover:underline">
              Full bio →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e8e5df] bg-[#faf9f7]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#b0a99f]">The club</p>
          <h2 className="mt-2 font-serif text-[32px] tracking-tight sm:text-[40px]">Tucked away in Rhinebeck</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#6b665e]">
            {SITE.club} sits at {SITE.address}. Five Har-Tru clay courts outdoors, plus an indoor court so lessons can
            continue through winter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/new/visit"
              className="rounded-full bg-[#1a1a1a] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#2a2a2a]"
            >
              Plan your visit
            </Link>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#e8e5df] bg-white px-5 py-3 text-[14px] font-medium hover:bg-[#f0ede8]"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
