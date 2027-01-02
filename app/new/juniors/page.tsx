import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JUNIOR_PATH, SPRING_SCHEDULE, type Session } from "../club";
import { SessionPrice } from "../SessionPrice";

export const metadata: Metadata = { title: "Juniors" };

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const CLINIC_GROUPS = [
  { name: "Red Ball", names: ["Red Ball"] },
  { name: "Orange Ball", names: ["Orange Ball", "Orange Ball Progressive"] },
  { name: "Green Dot", names: ["Green Dot", "Green Dot Progressive"] },
  { name: "Yellow Ball", names: ["Yellow Ball", "Youth Yellow Ball", "Yellow Ball Progressive"] },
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
            After school
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          Red Ball takes the short court at 3:30. Orange, Green Dot, and Yellow follow as the evening goes on.
          Saturday progressives, Sunday team practice, and junior pickleball on the courts beside them.
        </p>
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
        <h2 className="mt-14 font-[family-name:var(--font-erc-display)] text-[32px]">Weekly junior sessions</h2>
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
          See the full schedule
        </Link>
      </section>
    </main>
  );
}
