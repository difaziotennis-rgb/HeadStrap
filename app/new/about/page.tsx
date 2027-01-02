import type { Metadata } from "next";
import Image from "next/image";
import { CLUB } from "../club";
import { PageIntro } from "../PageIntro";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro kicker="Est. 2024" title="The club" />
      <div className="relative mt-8 aspect-[16/9] overflow-hidden">
        <Image src="/erc/exterior.jpg" alt="Club exterior" fill className="object-cover" />
      </div>
      <div className="mt-8 space-y-5 text-[16px] leading-[1.8] text-[#2c3831]">
        <p>
          Ellington Racquet Club is an indoor club on Lower Butcher Road, with four tennis courts, four pickleball
          courts, and a lobby that looks onto the play. The building opened in 2024.
        </p>
        <p>
          The week runs from 7:30 in the morning until ten at night. Juniors come after school. Adults play before work
          and after dinner. Pickleball opens with the building and has league on Wednesday.
        </p>
        <p>
          Members and guests come from Ellington and the towns around it: Vernon, Tolland, Somers, Stafford, Enfield,
          South Windsor, East Windsor, and Willington. The club is twenty minutes from Hartford.
        </p>
        <p>
          {CLUB.address}, {CLUB.city}. {CLUB.phone}.
        </p>
      </div>
    </main>
  );
}
