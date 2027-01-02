"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  courtStates,
  dayName,
  formatClock,
  liveSessions,
  upcomingSessions,
} from "../live";

export function LiveBoard({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) {
    return <div className="min-h-[180px] border border-[#d9d1c1] bg-[#f7f3ea]" />;
  }

  const live = liveSessions(now);
  const upcoming = upcomingSessions(now, compact ? 3 : 5);
  const courts = courtStates(now);
  const openCount = courts.filter((court) => !court.session).length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#6d7a70]">
            {dayName(now)} · {formatClock(now)}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[32px] tracking-tight sm:text-[40px]">
            {live.length ? "On court now" : "Between sessions"}
          </h2>
        </div>
        <p className="text-[13px] text-[#4d5a52]">
          {openCount} {openCount === 1 ? "court" : "courts"} open
        </p>
      </div>

      <div className="mt-8 grid gap-px bg-[#d9d1c1] sm:grid-cols-2 lg:grid-cols-4">
        {courts.map((court) => (
          <div key={court.id} className="bg-[#f7f3ea] p-4">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[12px] uppercase tracking-[0.16em] text-[#6d7a70]">{court.id}</p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#6d7a70]">
                {court.session ? "In play" : "Open"}
              </p>
            </div>
            <p className="mt-2 font-[family-name:var(--font-erc-display)] text-[22px] leading-tight">
              {court.session ? court.session.name : "Available"}
            </p>
            <p className="mt-2 text-[12px] text-[#4d5a52]">
              {court.session
                ? `${court.session.start} – ${court.session.end}`
                : court.next
                  ? `Next · ${court.next.name} at ${court.next.start}`
                  : "Open for the rest of the day"}
            </p>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">Still to come today</p>
            <ul className="mt-4 divide-y divide-[#e6dfd0] border-y border-[#e6dfd0]">
              {upcoming.length ? (
                upcoming.map((session) => (
                  <li key={`${session.start}-${session.name}`} className="flex items-baseline justify-between gap-4 py-3">
                    <div>
                      <p className="text-[15px]">{session.name}</p>
                      <p className="text-[12px] text-[#6d7a70]">
                        {session.start} · {session.courts}
                      </p>
                    </div>
                    <p className="text-[12px] text-[#4d5a52]">{session.level}</p>
                  </li>
                ))
              ) : (
                <li className="py-3 text-[14px] text-[#4d5a52]">The published day is finished. Courts stay open until ten.</li>
              )}
            </ul>
          </div>
          <div className="border border-[#d9d1c1] bg-[#ebe4d4] p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">An open court</p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">
              A court in play is held for the session on it. An open court can be booked for the hour.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/new/book"
                className="border border-[#14211b] bg-[#14211b] px-4 py-2 text-[12px] uppercase tracking-[0.14em] text-[#f4f0e6]"
              >
                Book an open court
              </Link>
              <Link href="/new/schedule" className="border border-[#14211b] px-4 py-2 text-[12px] uppercase tracking-[0.14em]">
                Full week
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
