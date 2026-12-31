import Image from "next/image";
import Link from "next/link";
import { CLUB, EVENTS, SPRING_SCHEDULE } from "./club";

const featuredNames = [
  "Ladies Doubles Lab",
  "Red Ball",
  "High Performance Juniors",
  "Pickleball League Night",
  "Friday Evening Social",
  "Sunday Afternoon Social",
];

const featured = featuredNames
  .map((name) => SPRING_SCHEDULE.find((session) => session.name === name))
  .filter((session): session is (typeof SPRING_SCHEDULE)[number] => Boolean(session));

export default function ClubHomePage() {
  return (
    <main>
      <section className="border-b border-[#d9d1c1]">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex min-w-0 flex-col justify-end px-4 py-14 sm:px-6 sm:py-20">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6d7a70]">
              Ellington, Connecticut · Twenty minutes from Hartford
            </p>
            <h1 className="mt-5 max-w-xl font-[family-name:var(--font-erc-display)] text-[40px] leading-[0.94] tracking-tight sm:text-[76px]">
              The indoor club the towns around here gather around.
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#4d5a52] sm:text-[18px]">
              Tennis and pickleball under one roof for Ellington, Vernon, Tolland, Somers, and the neighboring suburbs.
              First visits, family Saturdays, and players who take the game seriously.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/new/visit"
                className="border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
              >
                Plan a first visit
              </Link>
              <Link
                href="/new/schedule"
                className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#14211b]"
              >
                See this week
              </Link>
            </div>
          </div>
          <div className="relative min-h-[280px] min-w-0 lg:min-h-[640px]">
            <Image
              src="/erc/tennis-wide.jpg"
              alt="Indoor tennis courts at Ellington Racquet Club"
              fill
              priority
              className="object-cover object-[center_70%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14211b]/80 to-transparent p-6 text-[#f4f0e6]">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#d8c7a2]">Four tennis · Four pickleball</p>
              <p className="mt-1 font-[family-name:var(--font-erc-display)] text-[28px]">Lower Butcher Road</p>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-b border-[#d9d1c1] bg-[#14211b] py-4 text-[#d8c7a2]">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-4 text-[11px] uppercase tracking-[0.22em] sm:px-6">
          {CLUB.towns.map((town) => (
            <span key={town}>{town}</span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">The standard</p>
        <blockquote className="mt-4 max-w-3xl font-[family-name:var(--font-erc-display)] text-[34px] leading-[1.05] tracking-tight sm:text-[52px]">
          Movement is medicine.
          <span className="block text-[#6d7a70]">Play is essential.</span>
        </blockquote>
        <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          People return when a visit leaves them better than they arrived: a cleaner rally, a clearer next shot, a partner
          who already knows their name. That is the feeling this club is built to give, whether you are picking up a
          racquet for the first time or training for the next match.
        </p>
        <div className="mt-12 grid gap-px bg-[#d9d1c1] md:grid-cols-3">
          {[
            {
              title: "Play at your level",
              body: "Clinics, open play, and socials are grouped so the hour feels competitive, welcoming, and worth repeating.",
            },
            {
              title: "Get better, often",
              body: "Juniors move through a clear pathway. Adults have a weekly rhythm of lessons, live ball, and match play.",
            },
            {
              title: "Feel at home",
              body: "A lounge, viewing windows, and club nights turn court time into a place people want to linger.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-[#f4f0e6] p-6">
              <h2 className="font-[family-name:var(--font-erc-display)] text-[26px]">{item.title}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#d9d1c1] bg-[#ebe4d4]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">This spring</p>
              <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[36px] tracking-tight sm:text-[48px]">
                Three ways into the club
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-[#4d5a52]">
              Juniors after school. Adults before work and after dinner. Pickleball for the friend who has never held a
              racquet.
            </p>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
            <Link href="/new/juniors" className="group relative min-h-[340px] overflow-hidden bg-[#14211b]">
              <Image src="/erc/tennis-wide.jpg" alt="" fill className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] via-[#14211b]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#d8c7a2]">Ages 5–18</p>
                <h3 className="mt-2 font-[family-name:var(--font-erc-display)] text-[36px]">Junior pathway</h3>
                <p className="mt-2 max-w-md text-[14px] text-white/80">
                  Red Ball through High Performance, Saturday progressives, and junior pickleball.
                </p>
              </div>
            </Link>
            <div className="grid gap-4">
              <Link href="/new/tennis" className="group relative min-h-[162px] overflow-hidden bg-[#14211b]">
                <Image src="/erc/viewing.jpg" alt="" fill className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[#14211b]/45" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-[family-name:var(--font-erc-display)] text-[28px]">Adult tennis</h3>
                  <p className="mt-1 text-[13px] text-white/80">Clinics, ladders, and Friday socials.</p>
                </div>
              </Link>
              <Link href="/new/pickleball" className="group relative min-h-[162px] overflow-hidden bg-[#14211b]">
                <Image src="/erc/pickleball.jpg" alt="" fill className="object-cover opacity-85 transition duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[#14211b]/40" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-[family-name:var(--font-erc-display)] text-[28px]">Pickleball</h3>
                  <p className="mt-1 text-[13px] text-white/80">Open play, clinics, league night, mixers.</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">A New England club</p>
          <h2 className="mt-3 font-[family-name:var(--font-erc-display)] text-[36px] leading-[1.02] tracking-tight sm:text-[48px]">
            Crystal Lake in summer. Shenipsit in the fall. This room when the weather turns.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-[#4d5a52]">
            Ellington still farms, still gathers at the lake, and still sits against the state forest. The club is the
            indoor counterpart: a winter and shoulder-season home for families from town and from the suburbs around
            Hartford. Come for the hour on court. Stay because the room feels like yours.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src="/erc/lounge.jpg" alt="Courtside lounge" fill className="object-cover" />
        </div>
      </section>

      <section className="bg-[#1b3a5f] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">This week at the club</p>
            <h2 className="mt-3 font-[family-name:var(--font-erc-display)] text-[36px] tracking-tight sm:text-[46px]">
              There is a place for you here
            </h2>
            <ul className="mt-8 divide-y divide-white/15">
              {featured.map((session) => (
                <li key={`${session.day}-${session.start}-${session.name}`} className="flex items-baseline justify-between gap-4 py-3">
                  <div>
                    <p className="text-[15px]">{session.name}</p>
                    <p className="text-[12px] text-white/60">
                      {session.start} · {session.level}
                    </p>
                  </div>
                  <p className="text-[13px] text-[#d8c7a2]">{session.price}</p>
                </li>
              ))}
            </ul>
            <Link href="/new/schedule" className="mt-6 inline-flex text-[13px] uppercase tracking-[0.16em] hover:underline">
              Full spring schedule
            </Link>
          </div>
          <div className="relative min-h-[320px] overflow-hidden">
            <Image src="/erc/pickleball-wide.jpg" alt="Indoor pickleball courts" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">Calendar</p>
        <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[34px] tracking-tight">Nights worth coming back for</h2>
        <ul className="mt-8 grid gap-px bg-[#d9d1c1] sm:grid-cols-2 lg:grid-cols-5">
          {EVENTS.map((event) => (
            <li key={event.title} className="bg-[#f4f0e6] p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">{event.date}</p>
              <p className="mt-2 text-[15px] font-medium">{event.title}</p>
              <p className="mt-1 text-[12px] text-[#4d5a52]">{event.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-[#d9d1c1] px-4 py-16 text-center sm:px-6 sm:py-20">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">First visit</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-erc-display)] text-[36px] tracking-tight sm:text-[48px]">
          Everyone is welcome. The club is ready when you are.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[#4d5a52]">
          Walk in for a tour, book a court, or start with a clinic at your level. We will help you find the right first
          hour.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/new/membership"
            className="border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
          >
            See memberships
          </Link>
          <Link href="/new/book" className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
            Book a court
          </Link>
        </div>
      </section>
    </main>
  );
}
