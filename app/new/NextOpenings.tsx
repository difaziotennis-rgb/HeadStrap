"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readAllSlots, buildDateStr } from "@/lib/booking-data";
import { formatTime, getHoursForDay } from "@/lib/utils";
import type { TimeSlot } from "@/lib/types";
import { SITE } from "./site";

function prettyDate(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function slotIsBookable(slot: TimeSlot, today: string, hourNow: number) {
  if (!slot.available || slot.booked) return false;
  const dateStr = String(slot.date).slice(0, 10);
  if (dateStr < today) return false;
  if (dateStr === today && slot.hour <= hourNow) return false;
  const day = new Date(`${dateStr}T12:00:00`).getDay();
  return getHoursForDay(day).includes(slot.hour);
}

export function NextOpenings() {
  const [slots, setSlots] = useState<TimeSlot[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    readAllSlots()
      .then((all) => {
        if (cancelled) return;
        const now = new Date();
        const today = buildDateStr(now);
        const hourNow = now.getHours() + now.getMinutes() / 60;
        const horizon = new Date(now);
        horizon.setDate(horizon.getDate() + 90);
        const last = buildDateStr(horizon);
        const open = Object.values(all)
          .filter((slot) => slotIsBookable(slot, today, hourNow) && String(slot.date).slice(0, 10) <= last)
          .sort((a, b) => String(a.date).localeCompare(String(b.date)) || a.hour - b.hour)
          .slice(0, 4);
        setSlots(open);
      })
      .catch(() => {
        if (!cancelled) setSlots([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (slots === null) {
    return <p className="text-[13px] text-[#8a8477]">Checking the calendar…</p>;
  }

  if (slots.length === 0) {
    return (
      <div className="rounded-xl border border-[#ece8e2] bg-white px-4 py-4">
        <p className="text-[14px] leading-relaxed text-[#6b665e]">
          No open times are posted right now. Check the calendar, or text {SITE.phone} and Derek will find a time.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href="/new/book" className="text-[13px] font-medium text-[#1a1a1a] hover:underline">
            Open the calendar
          </Link>
          <a href={SITE.phoneHref} className="text-[13px] font-medium text-[#1a1a1a] hover:underline">
            Text {SITE.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {slots.map((slot) => (
        <li key={slot.id}>
          <Link
            href={`/new/book?date=${String(slot.date).slice(0, 10)}&hour=${slot.hour}`}
            className="flex items-center justify-between rounded-xl border border-[#ece8e2] bg-white px-4 py-3 hover:border-[#d9d3c9]"
          >
            <span className="text-[14px] font-medium text-[#1a1a1a]">{prettyDate(String(slot.date).slice(0, 10))}</span>
            <span className="text-[13px] text-[#6b665e]">{formatTime(slot.hour)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
