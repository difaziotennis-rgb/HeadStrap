"use client";

import { useEffect, useMemo, useState } from "react";
import { DAYS } from "../club";
import { courtsIn, minutesFromLabel, sessionsOn, type CourtId } from "../live";

const HOURS = [
  "7:30 AM",
  "8 AM",
  "9 AM",
  "10 AM",
  "11 AM",
  "12 PM",
  "1 PM",
  "2 PM",
  "3 PM",
  "4 PM",
  "5 PM",
  "6 PM",
  "7 PM",
  "8 PM",
  "9 PM",
];
const DAYS_AHEAD = 14;

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function dateKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function dayLabel(date: Date, today: Date) {
  if (dateKey(date) === dateKey(today)) return "Today";
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function sessionHolding(day: number, court: CourtId, hour: string) {
  const start = minutesFromLabel(hour);
  const end = start + 60;
  return (
    sessionsOn(day).find((session) => {
      if (!courtsIn(session.courts).includes(court)) return false;
      return start < minutesFromLabel(session.end) && end > minutesFromLabel(session.start);
    }) ?? null
  );
}

export function BookBoard() {
  const [today, setToday] = useState<Date | null>(null);
  const [offset, setOffset] = useState(0);
  const [sport, setSport] = useState<"tennis" | "pickleball">("tennis");
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    setToday(startOfDay(new Date()));
  }, []);

  const dates = useMemo(() => {
    if (!today) return [];
    return Array.from({ length: DAYS_AHEAD + 1 }, (_, index) => addDays(today, index));
  }, [today]);

  const selected = dates[offset] ?? null;
  const courts = (sport === "tennis" ? ["T1", "T2", "T3", "T4"] : ["P1", "P2", "P3", "P4"]) as CourtId[];

  if (!today || !selected) {
    return <div className="min-h-[280px] border border-[#d9d1c1] bg-[#f7f3ea]" />;
  }

  const weekday = selected.getDay();

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {dates.map((date, index) => (
          <button
            key={dateKey(date)}
            type="button"
            onClick={() => {
              setOffset(index);
              setPicked(null);
            }}
            className={`shrink-0 border px-3.5 py-2 text-[12px] uppercase tracking-[0.14em] ${
              offset === index ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] text-[#4d5a52]"
            }`}
          >
            {dayLabel(date, today)}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        {(["tennis", "pickleball"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setSport(value);
              setPicked(null);
            }}
            className={`border px-4 py-2 text-[12px] uppercase tracking-[0.14em] ${
              sport === value ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] text-[#4d5a52]"
            }`}
          >
            {value === "tennis" ? "Tennis" : "Pickleball"}
          </button>
        ))}
      </div>

      <p className="mt-4 text-[13px] text-[#4d5a52]">
        {DAYS[weekday]} · {selected.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
      </p>

      <div className="mt-4 overflow-x-auto border border-[#d9d1c1] bg-[#f7f3ea]">
        <table className="min-w-[640px] w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-[#d9d1c1] text-[11px] uppercase tracking-[0.14em] text-[#6d7a70]">
              <th className="px-4 py-3 font-medium">Time</th>
              {courts.map((court) => (
                <th key={court} className="px-3 py-3 font-medium">
                  {court}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((hour) => (
              <tr key={hour} className="border-b border-[#e6dfd0]">
                <td className="px-4 py-2.5 font-medium">{hour}</td>
                {courts.map((court) => {
                  const id = `${dateKey(selected)}-${court}-${hour}`;
                  const held = sessionHolding(weekday, court, hour);
                  const active = picked === id;
                  return (
                    <td key={id} className="px-3 py-2">
                      <button
                        type="button"
                        disabled={Boolean(held)}
                        title={held ? held.name : undefined}
                        onClick={() => setPicked(id)}
                        className={`w-full px-2 py-2 text-[12px] ${
                          held
                            ? "bg-[#ebe4d4] text-[#9aa399]"
                            : active
                              ? "bg-[#14211b] text-[#f4f0e6]"
                              : "bg-[#e4eee6] text-[#1c3328] hover:bg-[#d5e4d8]"
                        }`}
                      >
                        {held ? "Held" : active ? "Selected" : "Open"}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5 border border-[#d9d1c1] bg-[#ebe4d4] p-5">
        {picked ? (
          <p className="text-[14px]">
            <span className="font-medium">
              {selected.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} ·{" "}
              {picked.split("-").slice(-2).join(" · ")}
            </span>{" "}
            is selected.
          </p>
        ) : (
          <p className="text-[14px] text-[#4d5a52]">Choose an open hour.</p>
        )}
      </div>
    </div>
  );
}
