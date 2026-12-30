import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "../site";

export const metadata: Metadata = {
  title: "About Derek",
  description: "Derek DiFazio — tennis professional, Clemson, national doubles champion, Director of Tennis in Rhinebeck.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="relative min-h-[52vh] overflow-hidden bg-black">
        <Image
          src="/derek-bio.png"
          alt="Derek DiFazio"
          fill
          priority
          className="object-cover object-[center_12%] opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-3xl flex-col justify-end px-4 pb-12 pt-24 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/55">Tennis professional</p>
          <h1 className="mt-2 font-serif text-[42px] tracking-tight text-white sm:text-[56px]">{SITE.coach}</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <blockquote className="border-l-2 border-[#1a1a1a] pl-5">
          <p className="font-serif text-[26px] leading-snug tracking-tight sm:text-[30px]">
            Movement is medicine.
            <span className="mt-1 block text-[#8a8477]">Play is essential.</span>
          </p>
        </blockquote>

        <div className="mt-10 space-y-5 text-[16px] leading-[1.8] text-[#4a453e]">
          <p>
            A native New Yorker, Derek has over 15 years of coaching experience from the beginner to Division I and
            professional levels and loves working with players of all ages and abilities.
          </p>
          <p>
            A national doubles champion as both a junior and an adult, Derek was ranked as high as #1 in New York and the
            Eastern Section, before playing #1 singles and doubles at Division I Clemson University where he achieved a
            top 25 ITA ranking and an ATP singles ranking while competing professionally.
          </p>
          <p>
            He now teaches at {SITE.club} in Rhinebeck — a quiet club with Har-Tru clay in season and an indoor court
            through the winter. The work is the same either way: help you move better, see the court more clearly, and
            enjoy the game enough to keep playing.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {[
            { label: "Playing", value: "Clemson · #1 singles & doubles" },
            { label: "Rankings", value: "Top 25 ITA · ATP singles" },
            { label: "Titles", value: "National doubles champion" },
            { label: "Coaching", value: "15+ years, all levels" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-[#e8e5df] bg-white px-5 py-4">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#b0a99f]">{item.label}</p>
              <p className="mt-1 text-[15px] font-medium">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/new/book"
            className="rounded-full bg-[#1a1a1a] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#2a2a2a]"
          >
            Book a lesson
          </Link>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#e8e5df] bg-white px-5 py-3 text-[14px] font-medium hover:bg-[#f0ede8]"
          >
            {SITE.instagram}
          </a>
        </div>
      </section>
    </main>
  );
}
