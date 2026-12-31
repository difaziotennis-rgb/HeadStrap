"use client";

import { useMemo, useState } from "react";
import { DAYS, SPRING_SCHEDULE, type Audience, type Sport } from "../club";

const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

function minutes(label: string) {
  const match = label.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return 0;
  let hour = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hour += 12;
  return hour * 60 + Number(match[2]);
}

export function ScheduleBoard() {
  const [day, setDay] = useState(1);
  const [sport, setSport] = useState<Sport | "all">("all");
  const [audience, setAudience] = useState<Audience | "all">("all");

  const rows = useMemo(
    () =>
      SPRING_SCHEDULE.filter((session) => session.day === day)
        .filter((session) => sport === "all" || session.sport === sport || session.sport === "both")
        .filter((session) => audience === "all" || session.audience === audience || session.audience === "all")
        .sort((a, b) => minutes(a.start) - minutes(b.start)),
    [day, sport, audience]
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {DAY_ORDER.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDay(d)}
            className={`shrink-0 border px-3.5 py-2 text-[12px] uppercase tracking-[0.14em] ${
              day === d ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] bg-transparent text-[#4d5a52]"
            }`}
          >
            {DAYS[d].slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(["all", "tennis", "pickleball"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setSport(value)}
            className={`border px-3 py-1.5 text-[12px] uppercase tracking-[0.12em] ${
              sport === value ? "border-[#1b3a5f] bg-[#1b3a5f] text-white" : "border-[#d9d1c1] text-[#4d5a52]"
            }`}
          >
            {value === "all" ? "All sports" : value === "tennis" ? "Tennis" : "Pickleball"}
          </button>
        ))}
        {(["all", "junior", "adult"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setAudience(value)}
            className={`border px-3 py-1.5 text-[12px] uppercase tracking-[0.12em] ${
              audience === value ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] text-[#4d5a52]"
            }`}
          >
            {value === "all" ? "Everyone" : value === "junior" ? "Juniors" : "Adults"}
          </button>
        ))}
      </div>

      <ul className="mt-6 divide-y divide-[#d9d1c1] border border-[#d9d1c1] bg-[#f7f3ea]">
        {rows.map((session) => (
          <li key={`${session.day}-${session.start}-${session.name}`} className="grid gap-2 px-4 py-4 sm:grid-cols-[140px_1fr_auto] sm:items-center">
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
            <p className="text-[14px] font-medium">{session.price}</p>
          </li>
        ))}
        {rows.length === 0 && <li className="px-4 py-8 text-center text-[14px] text-[#4d5a52]">No sessions match those filters.</li>}
      </ul>
    </div>
  );
}
