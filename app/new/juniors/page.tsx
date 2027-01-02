import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JUNIOR_PATH, SPRING_SCHEDULE, type Session } from "../club";
import { SessionPrice } from "../SessionPrice";

export const metadata: Metadata = { title: "Juniors" };

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const CLINIC_GROUPS = [
  { name: "Red Ball", names: ["Red Ball"] },
  { name: "Orange Ball", names: ["Orange Ball"] },
  { name: "Green Dot", names: ["Green Dot"] },
  { name: "Yellow Ball", names: ["Yellow Ball", "Youth Yellow Ball"] },
  { name: "High Performance", names: ["High Performance Juniors", "High Performance Match Play"] },
  { name: "Junior Pickleball", names: ["Junior Pickleball Pathway", "Junior Pickleball", "Junior Pickleball Games"] },
  { name: "Friday Junior Match Play", names: ["Friday Junior Match Play"] },
  { name: "Junior Team Practice", names: ["Junior Team Practice"] },
] as const;

function weekOrder(day: number) {
  return day === 0 ? 7 : day;
}

function groupSessions(sessions: Session[]) {
  const used = new Set<string>();
  const groups: { name: string; rows: Session[] }[] = CLINIC_GROUPS.map((group) => {
    const rows = sessions
      .filter((session) => (group.names as readonly string[]).includes(session.name))
      .sort((a, b) => weekOrder(a.day) - weekOrder(b.day) || a.start.localeCompare(b.start));
    rows.forEach((session) => used.add(`${session.day}-${session.start}-${session.name}`));
    return { name: group.name, rows };
  }).filter((group) => group.rows.length > 0);

  const leftovers = sessions.filter((session) => !used.has(`${session.day}-${session.start}-${session.name}`));
  if (leftovers.length > 0) {
    groups.push({ name: "Other junior sessions", rows: leftovers });
  }
  return groups;
}

export default function JuniorsPage() {
  const sessions = SPRING_SCHEDULE.filter((s) => s.audience === "junior");
  const groups = groupSessions(sessions);

  return (
    <main>
      <section className="relative min-h-[42vh] overflow-hidden bg-[#14211b]">
        <Image src="/erc/tennis-wide.jpg" alt="Junior tennis courts" fill priority className="object-cover object-[center_70%] opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] to-transparent" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">Spring 2027</p>
          <h1 className="mt-2 font-[family-name:var(--font-erc-display)] text-[44px] text-white sm:text-[64px]">
            Juniors
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          From the first rally to match play.
        </p>

        <section className="mt-12 border-y border-[#d9d1c1] py-10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">Philosophy</p>
          <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-erc-display)] text-[32px] tracking-tight sm:text-[40px]">
            How we develop juniors
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-[16px] leading-relaxed text-[#4d5a52]">
            <p>
              A junior starts with a ball and a court that fit. Red Ball, Orange Ball, and Green Dot come before a
              regulation game. Yellow Ball and High Performance follow when the player is ready for that work.
            </p>
            <p>
              Each stage is the game, played at that age and level. A player moves on when the rally, the movement, and
              the match are ready.
            </p>
            <p>
              The pathway is open to every age, every level, and every ability. A first class and a tournament week are
              both part of it. What we ask of each junior is attention, effort, and respect for the player across the
              net, in a win and in a loss.
            </p>
          </div>
          <div className="mt-8 grid gap-px bg-[#d9d1c1] md:grid-cols-3">
            {[
              {
                title: "The right ball",
                copy: "The court and the ball match the player, so the first rallies can succeed.",
              },
              {
                title: "Ready for the next stage",
                copy: "A junior moves on when the game at this stage is steady.",
              },
              {
                title: "Every junior",
                copy: "Every age, every level, and every ability has a group, and a next step.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#f7f3ea] p-5">
                <h3 className="font-[family-name:var(--font-erc-display)] text-[24px]">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">{item.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">The tradition</p>
          <h2 className="mt-3 font-[family-name:var(--font-erc-display)] text-[32px] tracking-tight">The junior week</h2>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#4d5a52]">
            After school, play begins at 3:30. Saturday keeps the same order from 10:30. Friday is for match play. In
            June, the junior club championship closes the spring.
          </p>
        </section>

        <div className="mt-10 grid gap-px bg-[#d9d1c1] md:grid-cols-5">
          {JUNIOR_PATH.map((step, i) => (
            <div key={step.name} className="bg-[#f7f3ea] p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">0{i + 1}</p>
              <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[22px]">{step.name}</h2>
              <p className="mt-1 text-[12px] text-[#6d7a70]">{step.ages}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#4d5a52]">{step.copy}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-14 font-[family-name:var(--font-erc-display)] text-[32px]">This week</h2>
        <div className="mt-5 divide-y divide-[#d9d1c1] border border-[#d9d1c1] bg-[#f7f3ea]">
          {groups.map((group) => {
            const ages = [...new Set(group.rows.map((row) => row.level))].join(" · ");
            return (
              <section key={group.name} className="px-4 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-erc-display)] text-[24px]">{group.name}</h3>
                  <p className="text-[12px] text-[#6d7a70]">{ages}</p>
                </div>
                <ul className="mt-3 space-y-2">
                  {group.rows.map((session) => (
                    <li
                      key={`${session.day}-${session.start}-${session.name}`}
                      className="flex flex-wrap items-baseline justify-between gap-2 text-[14px]"
                    >
                      <p>
                        <span className="font-medium">{DAY_LABELS[session.day]}</span>
                        <span className="text-[#4d5a52]">
                          {" "}
                          · {session.start}–{session.end}
                          {session.name !== group.name ? ` · ${session.name}` : ""}
                        </span>
                      </p>
                      <SessionPrice session={session} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
        <Link
          href="/new/schedule"
          className="mt-8 inline-flex border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
        >
          Full schedule
        </Link>
      </section>
    </main>
  );
}
