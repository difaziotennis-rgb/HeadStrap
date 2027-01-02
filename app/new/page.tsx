import Image from "next/image";
import Link from "next/link";
import { CLUB, EVENTS, SPRING_SCHEDULE } from "./club";
import { SessionPrice } from "./SessionPrice";
import { LiveBoard } from "./now/LiveBoard";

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
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6d7a70]">Ellington, Connecticut</p>
            <h1 className="mt-5 max-w-xl font-[family-name:var(--font-erc-display)] text-[40px] leading-[0.94] tracking-tight sm:text-[76px]">
              The lights stay on.
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#4d5a52] sm:text-[18px]">
              Four tennis courts and four pickleball courts on Lower Butcher Road. Open daily, 7:30 AM to 10:00 PM.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/new/intro"
                className="border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
              >
                A first visit
              </Link>
              <Link
                href="/new/schedule"
                className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#14211b]"
              >
                The week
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
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#d8c7a2]">{CLUB.hours}</p>
              <p className="mt-1 font-[family-name:var(--font-erc-display)] text-[28px]">Lower Butcher Road</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#d9d1c1] bg-[#1b3a5f] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:py-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">A first visit</p>
            <h2 className="mt-3 max-w-xl font-[family-name:var(--font-erc-display)] text-[34px] leading-[1.02] tracking-tight sm:text-[44px]">
              Thirty minutes on court.
            </h2>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-white/80">
              Then a tour of the club. Complimentary. Court shoes required.
            </p>
          </div>
          <Link
            href="/new/intro"
            className="inline-flex w-fit border border-white bg-white px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#1b3a5f]"
          >
            Ask for a time
          </Link>
        </div>
      </section>

      <section className="overflow-hidden border-b border-[#d9d1c1] bg-[#14211b] py-4 text-[#d8c7a2]">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-4 text-[11px] uppercase tracking-[0.22em] sm:px-6">
          {CLUB.towns.map((town) => (
            <span key={town}>{town}</span>
          ))}
        </div>
      </section>

      <section className="border-b border-[#d9d1c1] bg-[#f7f3ea]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <LiveBoard compact />
          <Link href="/new/now" className="mt-6 inline-flex text-[13px] uppercase tracking-[0.16em] hover:underline">
            Court by court
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <blockquote className="max-w-3xl font-[family-name:var(--font-erc-display)] text-[34px] leading-[1.05] tracking-tight sm:text-[52px]">
          Movement is medicine.
          <span className="block text-[#6d7a70]">Play is essential.</span>
        </blockquote>
        <div className="mt-12 grid gap-px bg-[#d9d1c1] md:grid-cols-3">
          {[
            {
              time: "7:30 AM",
              title: "Before the drive",
              body: "Early tennis on one side. Pickleball on the other. The day starts here.",
            },
            {
              time: "3:30 PM",
              title: "After school",
              body: "Red Ball at 3:30. Orange, Green Dot, and Yellow Ball follow.",
            },
            {
              time: "6:00 PM",
              title: "Friday",
              body: "Doubles until eight. Pickleball after. The lounge is open between matches.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-[#f4f0e6] p-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">{item.time}</p>
              <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[26px]">{item.title}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#d9d1c1] bg-[#ebe4d4]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">{CLUB.seasonDates}</p>
          <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[36px] tracking-tight sm:text-[48px]">
            Spring 2027
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
            <Link href="/new/juniors" className="group relative min-h-[340px] overflow-hidden bg-[#14211b]">
              <Image src="/erc/tennis-wide.jpg" alt="" fill className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] via-[#14211b]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#d8c7a2]">Ages 5–18</p>
                <h3 className="mt-2 font-[family-name:var(--font-erc-display)] text-[36px]">After school</h3>
                <p className="mt-2 max-w-md text-[14px] text-white/80">
                  From the first rally to match play. Weekday clinics after school. Saturday from 10:30.
                </p>
              </div>
            </Link>
            <div className="grid gap-4">
              <Link href="/new/tennis" className="group relative min-h-[162px] overflow-hidden bg-[#14211b]">
                <Image src="/erc/viewing.jpg" alt="" fill className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[#14211b]/45" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-[family-name:var(--font-erc-display)] text-[28px]">Tennis</h3>
                  <p className="mt-1 text-[13px] text-white/80">A first class on Monday. Doubles on Friday.</p>
                </div>
              </Link>
              <Link href="/new/pickleball" className="group relative min-h-[162px] overflow-hidden bg-[#14211b]">
                <Image src="/erc/pickleball.jpg" alt="" fill className="object-cover opacity-85 transition duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[#14211b]/40" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-[family-name:var(--font-erc-display)] text-[28px]">Pickleball</h3>
                  <p className="mt-1 text-[13px] text-white/80">Noon open play. Wednesday league. Friday after tennis.</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">Ellington</p>
          <h2 className="mt-3 font-[family-name:var(--font-erc-display)] text-[36px] leading-[1.02] tracking-tight sm:text-[48px]">
            Twenty minutes from Hartford.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-[#4d5a52]">
            The lobby looks onto the tennis courts. The gallery screens show the play. A racquet or paddle can be borrowed at the desk.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src="/erc/lounge.jpg" alt="Courtside lounge" fill className="object-cover" />
        </div>
      </section>

      <section className="bg-[#1b3a5f] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">On the board</p>
            <h2 className="mt-3 font-[family-name:var(--font-erc-display)] text-[36px] tracking-tight sm:text-[46px]">
              This week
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
                  <SessionPrice session={session} tone="dark" />
                </li>
              ))}
            </ul>
            <Link href="/new/schedule" className="mt-6 inline-flex text-[13px] uppercase tracking-[0.16em] hover:underline">
              Full schedule
            </Link>
          </div>
          <div className="relative min-h-[320px] overflow-hidden">
            <Image src="/erc/pickleball-wide.jpg" alt="Indoor pickleball courts" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">The club year</p>
        <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[34px] tracking-tight">The calendar</h2>
        <ul className="mt-8 grid gap-px bg-[#d9d1c1] sm:grid-cols-2 lg:grid-cols-3">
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
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">55 Lower Butcher Road</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-erc-display)] text-[36px] tracking-tight sm:text-[48px]">
          See you on court.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[#4d5a52]">
          {CLUB.phone} · {CLUB.hours}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/new/intro"
            className="border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
          >
            A first visit
          </Link>
          <Link href="/new/book" className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
            Book a court
          </Link>
          <Link href="/new/membership" className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
            Membership
          </Link>
          <Link href="/new/hire" className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
            Private hire
          </Link>
        </div>
      </section>
    </main>
  );
}
