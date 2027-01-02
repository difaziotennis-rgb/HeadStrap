"use client";

import { useState } from "react";

export function IntroForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [when, setWhen] = useState("A weekday morning");
  const [message, setMessage] = useState<string | null>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setMessage("Add your name and email so the desk can offer a time.");
      return;
    }
    setMessage("The desk will write back with a time for the thirty minutes and the walk through the building.");
  }

  return (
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
      <label className="mt-4 block text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
        A time that suits
        <select
          value={when}
          onChange={(event) => setWhen(event.target.value)}
          className="mt-2 w-full border border-[#d9d1c1] bg-white px-3 py-2 text-[15px] text-[#14211b]"
        >
          <option>A weekday morning</option>
          <option>After work</option>
          <option>Saturday or Sunday</option>
        </select>
      </label>
      <button
        type="submit"
        className="mt-6 border border-[#14211b] bg-[#14211b] px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] text-[#f4f0e6]"
      >
        Ask for a first visit
      </button>
      {message ? <p className="mt-3 text-[13px] text-[#4d5a52]">{message}</p> : null}
    </form>
  );
}
