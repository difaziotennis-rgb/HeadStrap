import type { Metadata } from "next";
import Image from "next/image";
import { CLUB } from "../club";
import { PageIntro } from "../PageIntro";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro kicker="Est. 2024 · Great Marsh" title="The indoor season" />
      <div className="relative mt-8 aspect-[16/9] overflow-hidden">
        <Image src="/erc/exterior.jpg" alt="Club exterior" fill className="object-cover" />
      </div>
      <div className="mt-8 space-y-5 text-[16px] leading-[1.8] text-[#2c3831]">
        <p>
          Ellington Racquet Club sits on Lower Butcher Road with four tennis courts, four pickleball courts, and a lobby
          that looks straight onto the play. The building opened in 2024. The week inside it is older than that: early
          hours, after school, Friday night.
        </p>
        <p>
          The town was once called the Great Marsh. It still farms, still spends summer at Crystal Lake, and still sits
          against Shenipsit State Forest. When the weather turns, the indoor hours move here, and the towns around it
          come with them: Vernon, Tolland, Somers, Stafford, Enfield, South Windsor, East Windsor, Willington.
        </p>
        <p>
          A junior’s first red ball is at 3:30. Adult tennis starts before the drive and runs past dinner. Pickleball
          opens at sunrise and has league on Wednesday. Both games share the building. The lounge holds the hour between
          them.
        </p>
        <p>
          {CLUB.address}, {CLUB.city}. {CLUB.phone}.
        </p>
      </div>
    </main>
  );
}
