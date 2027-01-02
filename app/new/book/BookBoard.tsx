"use client";

import { useMemo, useState } from "react";

const HOURS = ["7:30 AM", "8 AM", "9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "4 PM", "5 PM", "6 PM", "7 PM", "8 PM", "9 PM"];

export function BookBoard() {
  const [sport, setSport] = useState<"tennis" | "pickleball">("tennis");
  const [picked, setPicked] = useState<string | null>(null);
  const courts = sport === "tennis" ? ["T1", "T2", "T3", "T4"] : ["P1", "P2", "P3", "P4"];

  const taken = useMemo(() => new Set(["T2-6 PM", "T4-7 PM", "P1-8 AM", "P3-5 PM", "P4-9 AM"]), []);

  return (
    <div>
      <div className="flex gap-2">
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
      <div className="mt-6 overflow-x-auto border border-[#d9d1c1] bg-[#f7f3ea]">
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
                  const id = `${court}-${hour}`;
                  const busy = taken.has(id);
                  const active = picked === id;
                  return (
                    <td key={id} className="px-3 py-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => setPicked(id)}
                        className={`w-full px-2 py-2 text-[12px] ${
                          busy
                            ? "bg-[#ebe4d4] text-[#9aa399]"
                            : active
                              ? "bg-[#14211b] text-[#f4f0e6]"
                              : "bg-[#e4eee6] text-[#1c3328] hover:bg-[#d5e4d8]"
                        }`}
                      >
                        {busy ? "Held" : active ? "Selected" : "Open"}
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
            Prototype hold: <span className="font-medium">{picked.replace("-", " · ")}</span>. Live booking would confirm
            here. This screen is a design mock only.
          </p>
        ) : (
          <p className="text-[14px] text-[#4d5a52]">Tap an open hour to preview a reservation. No booking is created.</p>
        )}
      </div>
    </div>
  );
}
