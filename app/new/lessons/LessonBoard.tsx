"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { LESSON_PROS, NICK_HOURS, type LessonPro, type LessonSport } from "./pros";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export function LessonBoard() {
  const [sport, setSport] = useState<LessonSport>("tennis");
  const [openId, setOpenId] = useState<LessonPro["id"] | null>(null);
  const [day, setDay] = useState<(typeof NICK_HOURS)[number]["day"]>("Monday");
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const daySlots = useMemo(() => NICK_HOURS.find((entry) => entry.day === day)?.slots ?? [], [day]);
  const pros = useMemo(() => LESSON_PROS.filter((pro) => pro.sports.includes(sport)), [sport]);

  function chooseSport(next: LessonSport) {
    setSport(next);
    setOpenId(null);
    setSlot(null);
    setMessage(null);
  }

  function choosePro(id: LessonPro["id"]) {
    setOpenId((current) => (current === id ? null : id));
    setSlot(null);
    setMessage(null);
  }

  function requestDerek(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setMessage("Add your name and email so Derek can reply.");
      return;
    }
    const subject = encodeURIComponent("Lesson request with Derek DiFazio");
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${note.trim() || "I would like to request a lesson."}`
    );
    window.location.href = `mailto:difaziotennis@gmail.com?subject=${subject}&body=${body}`;
    setMessage("Derek will write back with a time.");
  }

  function bookNick(event: React.FormEvent) {
    event.preventDefault();
    if (!slot) {
      setMessage("Choose an open hour.");
      return;
    }
    if (!name.trim() || !email.trim()) {
      setMessage("Add your name and email to hold the hour.");
      return;
    }
    setMessage(`The hour is held with Nick Schlapak, ${day} at ${slot}.`);
  }

  function inquire(event: React.FormEvent, proName: string) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setMessage("Add your name and email so the desk can reply.");
      return;
    }
    setMessage(`The desk will write back with a time for ${proName}.`);
  }

  return (
    <div className="mt-10">
      <div className="flex gap-2">
        {(["tennis", "pickleball"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => chooseSport(value)}
            className={`border px-4 py-2 text-[12px] uppercase tracking-[0.14em] ${
              sport === value ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] text-[#4d5a52]"
            }`}
          >
            {value === "tennis" ? "Tennis" : "Pickleball"}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-px bg-[#d9d1c1]">
      {pros.map((pro) => {
        const open = openId === pro.id;
        return (
          <article key={pro.id} className="bg-[#f7f3ea]">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => choosePro(pro.id)}
              className="grid w-full gap-5 p-5 text-left sm:grid-cols-[140px_1fr_auto] sm:items-center sm:p-6"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e6dfd0] sm:aspect-square">
                {pro.image ? (
                  <Image src={pro.image} alt={pro.imageAlt} fill className="object-cover object-top" />
                ) : (
                  <div className="flex h-full items-center justify-center font-[family-name:var(--font-erc-display)] text-[32px] text-[#6d7a70]">
                    {initials(pro.name)}
                  </div>
                )}
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6d7a70]">{pro.title}</p>
                <h2 className="mt-1 font-[family-name:var(--font-erc-display)] text-[32px] leading-none">{pro.name}</h2>
                <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#4d5a52]">{pro.bio}</p>
              </div>
              {pro.memberRate && pro.guestRate ? (
                <div className="text-left sm:text-right">
                  <p className="text-[18px] font-medium">{pro.memberRate}</p>
                  <p className="mt-1 text-[12px] text-[#6d7a70]">{pro.guestRate} non-member</p>
                </div>
              ) : (
                <div className="hidden sm:block" />
              )}
            </button>

            {open && (
              <div className="border-t border-[#e6dfd0] px-5 py-6 sm:px-6">
                <p className="max-w-3xl text-[15px] leading-relaxed text-[#2c3831]">{pro.longBio}</p>

                {pro.mode === "request" ? (
                  <form onSubmit={requestDerek} className="mt-6 grid max-w-xl gap-3">
                    <p className="text-[13px] text-[#4d5a52]">Leave a note. Derek will write back with a time.</p>
                    <label className="grid gap-1 text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
                      Name
                      <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className="border border-[#d9d1c1] bg-white px-3 py-2 text-[14px] normal-case tracking-normal text-[#14211b]"
                      />
                    </label>
                    <label className="grid gap-1 text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
                      Email
                      <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="border border-[#d9d1c1] bg-white px-3 py-2 text-[14px] normal-case tracking-normal text-[#14211b]"
                      />
                    </label>
                    <label className="grid gap-1 text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
                      Note
                      <textarea
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        rows={3}
                        className="border border-[#d9d1c1] bg-white px-3 py-2 text-[14px] normal-case tracking-normal text-[#14211b]"
                      />
                    </label>
                    <button
                      type="submit"
                      className="mt-1 inline-flex w-fit border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
                    >
                      Request a lesson
                    </button>
                  </form>
                ) : pro.mode === "book" ? (
                  <form onSubmit={bookNick} className="mt-6">
                    <p className="text-[13px] text-[#4d5a52]">Choose a day, then an hour.</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {NICK_HOURS.map((entry) => (
                        <button
                          key={entry.day}
                          type="button"
                          onClick={() => {
                            setDay(entry.day);
                            setSlot(null);
                            setMessage(null);
                          }}
                          className={`border px-3 py-2 text-[12px] uppercase tracking-[0.12em] ${
                            day === entry.day
                              ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]"
                              : "border-[#d9d1c1] text-[#4d5a52]"
                          }`}
                        >
                          {entry.day.slice(0, 3)}
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {daySlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => {
                            setSlot(time);
                            setMessage(null);
                          }}
                          className={`border px-3 py-2 text-[13px] ${
                            slot === time
                              ? "border-[#1b3a5f] bg-[#1b3a5f] text-white"
                              : "border-[#d9d1c1] text-[#14211b]"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                    <div className="mt-5 grid max-w-xl gap-3">
                      <label className="grid gap-1 text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
                        Name
                        <input
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          className="border border-[#d9d1c1] bg-white px-3 py-2 text-[14px] normal-case tracking-normal text-[#14211b]"
                        />
                      </label>
                      <label className="grid gap-1 text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
                        Email
                        <input
                          type="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          className="border border-[#d9d1c1] bg-white px-3 py-2 text-[14px] normal-case tracking-normal text-[#14211b]"
                        />
                      </label>
                      <button
                        type="submit"
                        className="mt-1 inline-flex w-fit border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
                      >
                        Book this hour
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={(event) => inquire(event, pro.name)} className="mt-6 grid max-w-xl gap-3">
                    <p className="text-[13px] text-[#4d5a52]">Leave a note. The desk will write back with a time.</p>
                    <label className="grid gap-1 text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
                      Name
                      <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className="border border-[#d9d1c1] bg-white px-3 py-2 text-[14px] normal-case tracking-normal text-[#14211b]"
                      />
                    </label>
                    <label className="grid gap-1 text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
                      Email
                      <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="border border-[#d9d1c1] bg-white px-3 py-2 text-[14px] normal-case tracking-normal text-[#14211b]"
                      />
                    </label>
                    <label className="grid gap-1 text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
                      Note
                      <textarea
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        rows={3}
                        className="border border-[#d9d1c1] bg-white px-3 py-2 text-[14px] normal-case tracking-normal text-[#14211b]"
                      />
                    </label>
                    <button
                      type="submit"
                      className="mt-1 inline-flex w-fit border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
                    >
                      Ask for a lesson
                    </button>
                  </form>
                )}

                {message && <p className="mt-4 max-w-xl text-[13px] text-[#4d5a52]">{message}</p>}
              </div>
            )}
          </article>
        );
      })}
      </div>
    </div>
  );
}
