"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const SESSION_KEY = "erc-member";

const UPCOMING = [
  { when: "Sun · 10:30 AM", what: "Court T2", detail: "One hour · member rate" },
  { when: "Mon · 7:00 PM", what: "Monday Night Tennis Social", detail: "Clinic registration" },
  { when: "Wed · 6:30 PM", what: "Private lesson", detail: "One hour on court" },
  { when: "Sat · 9:00 AM", what: "Adult Clinic", detail: "Ninety minutes" },
];

const PAST = [
  { when: "Dec 28", what: "Court T1", detail: "One hour · $45" },
  { when: "Dec 21", what: "Adult 3.0 Point Play", detail: "Clinic · $29" },
  { when: "Dec 14", what: "Court P3", detail: "One hour · $25" },
  { when: "Dec 7", what: "Friday Evening Social", detail: "Clinic · $16" },
];

const PAYMENTS = [
  { when: "Mar 12, 2027", what: "Adult membership", amount: "$599" },
  { when: "Dec 28, 2026", what: "Court T1", amount: "$45" },
  { when: "Dec 21, 2026", what: "Adult 3.0 Point Play", amount: "$29" },
  { when: "Dec 14, 2026", what: "Court P3", amount: "$25" },
];

const MEMBERS = [
  { name: "Alex Moreau", plan: "Adult", status: "Active", through: "March 2028", email: "alex@example.com" },
  { name: "Jordan Hale", plan: "Adult", status: "Active", through: "March 2028", email: "jordan@example.com" },
  { name: "Priya Shah", plan: "Adult", status: "Active", through: "January 2028", email: "priya@example.com" },
  { name: "Elena Voss", plan: "Adult", status: "Active", through: "April 2027", email: "elena@example.com" },
  { name: "Chris Palumbo", plan: "Adult", status: "Active", through: "March 2028", email: "chris@example.com" },
  { name: "Maya Ruiz", plan: "Junior", status: "Active", through: "March 2028", email: "maya@example.com" },
  { name: "Owen Drake", plan: "Junior", status: "Active", through: "June 2027", email: "owen@example.com" },
  { name: "Samira Chen", plan: "Junior", status: "Active", through: "March 2028", email: "samira@example.com" },
];

export function MemberPortal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signedIn, setSignedIn] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setSignedIn(window.sessionStorage.getItem(SESSION_KEY));
  }, []);

  const isAdmin = signedIn === "admin";

  function signIn(event: React.FormEvent) {
    event.preventDefault();
    const identifier = email.trim();
    if (!identifier || !password.trim()) {
      setMessage("Use the email and password on the membership.");
      return;
    }
    if (identifier.toLowerCase() === "admin") {
      if (password !== "admin") {
        setMessage("Use the email and password on the membership.");
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, "admin");
      setSignedIn("admin");
      setMessage(null);
      return;
    }
    window.sessionStorage.setItem(SESSION_KEY, identifier);
    setSignedIn(identifier);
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
            type="text"
            autoComplete="username"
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
          Sign in with the email on the membership.
        </p>
      </form>
    );
  }

  if (isAdmin) {
    return (
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">Signed in</p>
            <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[32px]">Admin</h2>
            <p className="mt-1 text-[14px] text-[#4d5a52]">Memberships on the books</p>
          </div>
          <button type="button" onClick={signOut} className="border border-[#14211b] px-4 py-2 text-[12px] uppercase tracking-[0.14em]">
            Sign out
          </button>
        </div>

        <div className="mt-8 grid gap-px bg-[#d9d1c1] md:grid-cols-3">
          {[
            { label: "Adult", value: "5", detail: "Tennis and pickleball" },
            { label: "Junior", value: "3", detail: "Ages 3–18" },
            { label: "Active", value: "8", detail: "Current memberships" },
          ].map((item) => (
            <div key={item.label} className="bg-[#f7f3ea] p-5">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6d7a70]">{item.label}</p>
              <p className="mt-2 font-[family-name:var(--font-erc-display)] text-[28px]">{item.value}</p>
              <p className="mt-2 text-[13px] text-[#4d5a52]">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-x-auto border border-[#d9d1c1] bg-[#f7f3ea]">
          <table className="min-w-[640px] w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#d9d1c1] text-[11px] uppercase tracking-[0.14em] text-[#6d7a70]">
                <th className="px-4 py-3 font-medium">Member</th>
                <th className="px-4 py-3 font-medium">Plan</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Through</th>
                <th className="px-4 py-3 font-medium">Email</th>
              </tr>
            </thead>
            <tbody>
              {MEMBERS.map((member) => (
                <tr key={member.email} className="border-b border-[#e6dfd0]">
                  <td className="px-4 py-3 font-medium">{member.name}</td>
                  <td className="px-4 py-3">{member.plan}</td>
                  <td className="px-4 py-3">{member.status}</td>
                  <td className="px-4 py-3">{member.through}</td>
                  <td className="px-4 py-3 text-[#4d5a52]">{member.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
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
          { label: "Court rate", value: "$45 / $25", detail: "Tennis / pickleball, all day" },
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

      <section className="mt-10">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">Payments</p>
        <ul className="mt-3 divide-y divide-[#e6dfd0] border-y border-[#e6dfd0]">
          {PAYMENTS.map((item) => (
            <li key={`${item.when}-${item.what}`} className="flex items-baseline justify-between gap-4 py-3">
              <div>
                <p className="text-[15px]">{item.what}</p>
                <p className="text-[12px] text-[#6d7a70]">{item.when}</p>
              </div>
              <p className="text-[14px]">{item.amount}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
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
