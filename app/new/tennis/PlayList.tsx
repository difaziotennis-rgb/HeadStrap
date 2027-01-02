"use client";

import { useEffect, useState } from "react";

const LEVELS = ["2.5", "3.0", "3.5", "4.0", "4.5", "Not sure"] as const;
const LOOKING = ["A fourth", "A partner", "A hit this week"] as const;
const STORAGE_KEY = "erc-play-list";

type Entry = {
  id: string;
  name: string;
  email: string;
  level: (typeof LEVELS)[number];
  looking: (typeof LOOKING)[number];
};

const SEED: Entry[] = [
  { id: "seed-1", name: "Maya R.", email: "", level: "3.0", looking: "A fourth" },
  { id: "seed-2", name: "Chris P.", email: "", level: "3.5", looking: "A partner" },
  { id: "seed-3", name: "Elena V.", email: "", level: "3.0", looking: "A hit this week" },
  { id: "seed-4", name: "Owen D.", email: "", level: "4.0", looking: "A fourth" },
];

function readStored(): Entry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Entry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function PlayList() {
  const [entries, setEntries] = useState<Entry[]>(SEED);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("3.0");
  const [looking, setLooking] = useState<(typeof LOOKING)[number]>("A fourth");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setEntries([...SEED, ...readStored()]);
  }, []);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setMessage("Add your name and an email the desk can use.");
      return;
    }
    const entry: Entry = {
      id: `${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      level,
      looking,
    };
    const stored = [...readStored(), entry];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    setEntries([...SEED, ...stored]);
    setName("");
    setEmail("");
    setMessage("You are on the list. If a game at your level needs a player, the desk writes to that email.");
  }

  return (
    <section id="play-list" className="mt-14 border-t border-[#d9d1c1] pt-12">
      <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">Looking for play</p>
      <h2 className="mt-3 font-[family-name:var(--font-erc-display)] text-[34px] tracking-tight sm:text-[44px]">
        A fourth, or a partner.
      </h2>
      <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
        Put your name down with an estimate of your level. When a court needs one more, the club will let you know.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={submit} className="border border-[#d9d1c1] bg-[#f7f3ea] p-6">
          <label className="block text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full border border-[#d9d1c1] bg-white px-3 py-2 text-[15px] text-[#14211b]"
            />
          </label>
          <label className="mt-4 block text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full border border-[#d9d1c1] bg-white px-3 py-2 text-[15px] text-[#14211b]"
            />
          </label>
          <fieldset className="mt-4">
            <legend className="text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">Level</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {LEVELS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setLevel(value)}
                  className={`border px-3 py-1.5 text-[12px] ${
                    level === value ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] text-[#4d5a52]"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-4">
            <legend className="text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">Looking for</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {LOOKING.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setLooking(value)}
                  className={`border px-3 py-1.5 text-[12px] ${
                    looking === value ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] text-[#4d5a52]"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>
          <button
            type="submit"
            className="mt-6 border border-[#14211b] bg-[#14211b] px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] text-[#f4f0e6]"
          >
            Put my name down
          </button>
          {message ? <p className="mt-3 text-[13px] text-[#4d5a52]">{message}</p> : null}
        </form>

        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">On the list</p>
          <ul className="mt-3 divide-y divide-[#e6dfd0] border-y border-[#e6dfd0]">
            {entries.map((entry) => (
              <li key={entry.id} className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <p className="text-[15px]">{entry.name}</p>
                  <p className="text-[12px] text-[#6d7a70]">{entry.looking}</p>
                </div>
                <p className="text-[13px] text-[#4d5a52]">{entry.level}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-[#6d7a70]">Emails stay with the desk. The list shows the name and the level.</p>
        </div>
      </div>
    </section>
  );
}
