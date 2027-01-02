"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const SESSION_KEY = "erc-member";

const UPCOMING = [
  { when: "Sun · 10:30 AM", what: "Court T2", detail: "One hour · member rate" },
  { when: "Mon · 7:00 PM", what: "Monday Night Tennis Social", detail: "Clinic registration" },
  { when: "Wed · 6:30 PM", what: "Private lesson", detail: "One hour on court" },
];

const PAST = [
  { when: "Dec 28", what: "Court T1", detail: "Prime hour" },
  { when: "Dec 21", what: "Adult 3.0 Point Play", detail: "Clinic" },
  { when: "Dec 14", what: "Court P3", detail: "Non-prime hour" },
  { when: "Dec 7", what: "Friday Evening Social", detail: "Clinic" },
];

export function MemberPortal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signedIn, setSignedIn] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setSignedIn(window.sessionStorage.getItem(SESSION_KEY));
  }, []);

  function signIn(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage("Use the email and password on the membership.");
      return;
    }
    window.sessionStorage.setItem(SESSION_KEY, email.trim());
    setSignedIn(email.trim());
    setMessage(null);
  }

  function signOut() {
    window.sessionStorage.removeItem(SESSION_KEY);
    setSignedIn(null);
    setPassword("");
  }

  if (!signedIn) {
    return (
      <form onSubmit={signIn} className="max-w-md border border-[#d9d1c1] bg-[#f7f3ea] p-6">
        <label className="block text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full border border-[#d9d1c1] bg-white px-3 py-2 text-[15px] text-[#14211b]"
          />
        </label>
        <label className="mt-4 block text-[12px] uppercase tracking-[0.14em] text-[#6d7a70]">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full border border-[#d9d1c1] bg-white px-3 py-2 text-[15px] text-[#14211b]"
          />
        </label>
        <button
          type="submit"
          className="mt-6 border border-[#14211b] bg-[#14211b] px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] text-[#f4f0e6]"
        >
          Sign in
        </button>
        {message ? <p className="mt-3 text-[13px] text-[#4d5a52]">{message}</p> : null}
        <p className="mt-4 text-[12px] leading-relaxed text-[#6d7a70]">
          The email on the membership opens the hours, the rate, and the record of play.
        </p>
      </form>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">Signed in</p>
          <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[32px]">Alex Moreau</h2>
          <p className="mt-1 text-[14px] text-[#4d5a52]">{signedIn}</p>
        </div>
        <button type="button" onClick={signOut} className="border border-[#14211b] px-4 py-2 text-[12px] uppercase tracking-[0.14em]">
          Sign out
        </button>
      </div>

      <div className="mt-8 grid gap-px bg-[#d9d1c1] md:grid-cols-3">
        {[
          { label: "Membership", value: "Adult", detail: "Tennis and pickleball · through March 2028" },
          { label: "Court rate", value: "$25 / $18", detail: "Prime / non-prime, year-round" },
          { label: "Booking window", value: "14 days", detail: "Permanent court time eligible" },
        ].map((item) => (
          <div key={item.label} className="bg-[#f7f3ea] p-5">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#6d7a70]">{item.label}</p>
            <p className="mt-2 font-[family-name:var(--font-erc-display)] text-[28px]">{item.value}</p>
            <p className="mt-2 text-[13px] text-[#4d5a52]">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">Coming up</p>
          <ul className="mt-3 divide-y divide-[#e6dfd0] border-y border-[#e6dfd0]">
            {UPCOMING.map((item) => (
              <li key={`${item.when}-${item.what}`} className="py-3">
                <p className="text-[12px] text-[#6d7a70]">{item.when}</p>
                <p className="mt-1 text-[15px]">{item.what}</p>
                <p className="text-[12px] text-[#4d5a52]">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">Earlier</p>
          <ul className="mt-3 divide-y divide-[#e6dfd0] border-y border-[#e6dfd0]">
            {PAST.map((item) => (
              <li key={`${item.when}-${item.what}`} className="py-3">
                <p className="text-[12px] text-[#6d7a70]">{item.when}</p>
                <p className="mt-1 text-[15px]">{item.what}</p>
                <p className="text-[12px] text-[#4d5a52]">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="mt-8 max-w-2xl text-[13px] leading-relaxed text-[#4d5a52]">
        The membership, the hours ahead, and the hours already played.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/new/book"
          className="border border-[#14211b] bg-[#14211b] px-4 py-2 text-[12px] uppercase tracking-[0.14em] text-[#f4f0e6]"
        >
          Book a court
        </Link>
        <Link href="/new/schedule" className="border border-[#14211b] px-4 py-2 text-[12px] uppercase tracking-[0.14em]">
          The week
        </Link>
      </div>
    </div>
  );
}
