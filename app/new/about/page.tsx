import type { Metadata } from "next";
import Image from "next/image";
import { CLUB } from "../club";
import { PageIntro } from "../PageIntro";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro kicker="Est. 2024 · Great Marsh" title="Ellington’s indoor racquet club" />
      <div className="relative mt-8 aspect-[16/9] overflow-hidden">
        <Image src="/erc/exterior.jpg" alt="Club exterior" fill className="object-cover" />
      </div>
      <div className="mt-8 space-y-5 text-[16px] leading-[1.8] text-[#2c3831]">
        <p>
          Ellington Racquet Club is an indoor home for tennis and pickleball in Ellington, Connecticut. Four courts for
          each sport, a lobby with court views, and a lounge for the hours around play.
        </p>
        <p>
          The town was once called the Great Marsh. It still farms, still gathers at Crystal Lake, and still sits against
          Shenipsit State Forest. The club is the indoor room for that same community, and for the towns around it:
          Vernon, Tolland, Somers, Stafford, Enfield, South Windsor, East Windsor, and Willington.
        </p>
        <p>
          The club is for everyone who wants to play: juniors taking a first red ball, adults returning to the game, and
          pickleball players looking for a regular group. The standard is simple. Play well, feel welcome, and leave
          wanting the next visit.
        </p>
        <p>
          {CLUB.address}, {CLUB.city}. {CLUB.phone}.
        </p>
      </div>
    </main>
  );
}
