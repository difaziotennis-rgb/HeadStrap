"use client";

import { useMemo, useState } from "react";
import { DAYS, SPRING_SCHEDULE, sessionDetail, type Audience, type Sport } from "../club";
import { SessionPrice } from "../SessionPrice";

const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

function minutes(label: string) {
  const match = label.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return 0;
  let hour = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hour += 12;
  return hour * 60 + Number(match[2]);
}

function sessionKey(session: { day: number; start: string; name: string }) {
  return `${session.day}-${session.start}-${session.name}`;
}

export function ScheduleBoard() {
  const [day, setDay] = useState(1);
  const [sport, setSport] = useState<Sport>("tennis");
  const [audience, setAudience] = useState<Audience | "all">("all");
  const [open, setOpen] = useState<string | null>(null);

  const rows = useMemo(
    () =>
      SPRING_SCHEDULE.filter((session) => session.day === day)
        .filter((session) => session.sport === sport || session.sport === "both")
        .filter((session) => audience === "all" || session.audience === audience || session.audience === "all")
        .sort((a, b) => minutes(a.start) - minutes(b.start)),
    [day, sport, audience]
  );

  function chooseDay(next: number) {
    setDay(next);
    setOpen(null);
  }

  function chooseSport(next: Sport) {
    setSport(next);
    setOpen(null);
  }

  function chooseAudience(next: Audience | "all") {
    setAudience(next);
    setOpen(null);
  }

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {DAY_ORDER.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => chooseDay(d)}
            className={`shrink-0 border px-3.5 py-2 text-[12px] uppercase tracking-[0.14em] ${
              day === d ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] bg-transparent text-[#4d5a52]"
            }`}
          >
            {DAYS[d].slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {(["tennis", "pickleball"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => chooseSport(value)}
            className={`shrink-0 border px-3 py-1.5 text-[12px] uppercase tracking-[0.12em] ${
              sport === value ? "border-[#1b3a5f] bg-[#1b3a5f] text-white" : "border-[#d9d1c1] text-[#4d5a52]"
            }`}
          >
            {value === "tennis" ? "Tennis" : "Pickleball"}
          </button>
        ))}
        {(["all", "junior", "adult"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => chooseAudience(value)}
            className={`shrink-0 border px-3 py-1.5 text-[12px] uppercase tracking-[0.12em] ${
              audience === value ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] text-[#4d5a52]"
            }`}
          >
            {value === "all" ? "All" : value === "junior" ? "Juniors" : "Adults"}
          </button>
        ))}
      </div>

      <ul className="mt-6 divide-y divide-[#d9d1c1] border border-[#d9d1c1] bg-[#f7f3ea]">
        {rows.map((session) => {
          const key = sessionKey(session);
          const expanded = open === key;
          const detail = sessionDetail(session);
          return (
            <li key={key}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : key)}
                className="grid w-full gap-2 px-4 py-4 text-left sm:grid-cols-[140px_1fr_auto] sm:items-center"
              >
                <p className="text-[13px] font-medium text-[#14211b]">
                  {session.start}
                  <span className="block text-[12px] font-normal text-[#6d7a70]">{session.end}</span>
                </p>
                <div>
                  <p className="text-[15px] font-medium">{session.name}</p>
                  <p className="text-[12px] text-[#4d5a52]">
                    {session.level} · {session.courts} · {session.sport}
                  </p>
                </div>
                <span className="flex items-center justify-between gap-4 sm:justify-end">
                  <SessionPrice session={session} />
                  <span className="text-[18px] leading-none text-[#6d7a70]" aria-hidden="true">
                    {expanded ? "–" : "+"}
                  </span>
                </span>
              </button>
              {expanded && (
                <div className="border-t border-[#e6dfd0] bg-[#f4f0e6] px-4 py-4 sm:pl-[156px]">
                  <p className="max-w-2xl text-[14px] leading-relaxed text-[#2c3831]">{detail.copy}</p>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.18em] text-[#6d7a70]">Who can attend</dt>
                      <dd className="mt-1 text-[13px] leading-relaxed text-[#4d5a52]">{detail.who}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.18em] text-[#6d7a70]">What to expect</dt>
                      <dd className="mt-1 text-[13px] leading-relaxed text-[#4d5a52]">{detail.expect}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </li>
          );
        })}
        {rows.length === 0 && <li className="px-4 py-8 text-center text-[14px] text-[#4d5a52]">No sessions match those filters.</li>}
      </ul>
    </div>
  );
}
