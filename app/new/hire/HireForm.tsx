"use client";

import { useState } from "react";

const OPTIONS = ["One court", "Two courts", "Four courts", "The whole club"] as const;

export function HireForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [choice, setChoice] = useState<(typeof OPTIONS)[number]>("One court");
  const [occasion, setOccasion] = useState("A birthday");
  const [message, setMessage] = useState<string | null>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setMessage("Add your name and email so the desk can reply.");
      return;
    }
    setMessage(`${choice} for ${occasion.toLowerCase()}. The desk will confirm the hour and the rate.`);
  }

  return (
    <form onSubmit={submit} className="border border-[#d9d1c1] bg-[#f7f3ea] p-6">
      <fieldset>
        <legend className="text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">The room</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {OPTIONS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setChoice(value)}
              className={`border px-3 py-1.5 text-[12px] ${
                choice === value ? "border-[#14211b] bg-[#14211b] text-[#f4f0e6]" : "border-[#d9d1c1] text-[#4d5a52]"
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="mt-4 block text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
        The occasion
        <select
          value={occasion}
          onChange={(event) => setOccasion(event.target.value)}
          className="mt-2 w-full border border-[#d9d1c1] bg-white px-3 py-2 text-[15px] text-[#14211b]"
        >
          <option>A birthday</option>
          <option>A company night</option>
          <option>A private gathering</option>
        </select>
      </label>
      <label className="mt-4 block text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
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
      <button
        type="submit"
        className="mt-6 border border-[#14211b] bg-[#14211b] px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] text-[#f4f0e6]"
      >
        Ask about the evening
      </button>
      {message ? <p className="mt-3 text-[13px] text-[#4d5a52]">{message}</p> : null}
    </form>
  );
}
