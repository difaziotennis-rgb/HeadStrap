import type { Metadata } from "next";
import Link from "next/link";
import { COURT_RATES, MEMBERSHIPS } from "../club";
import { PageIntro } from "../PageIntro";

export const metadata: Metadata = { title: "Membership" };

export default function MembershipPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <PageIntro
        kicker="Adult and Junior"
        title="Membership"
        copy="Tennis and pickleball, year-round. Member court rates, and fourteen days to book. Rates are subject to 10% tax."
      />
      <div className="mt-10 grid gap-px bg-[#d9d1c1] md:grid-cols-2">
        {MEMBERSHIPS.map((plan) => (
          <div key={plan.id} className={`p-6 ${plan.featured ? "bg-[#14211b] text-[#f4f0e6]" : "bg-[#f7f3ea]"}`}>
            <p className={`text-[11px] uppercase tracking-[0.18em] ${plan.featured ? "text-[#d8c7a2]" : "text-[#6d7a70]"}`}>
              {plan.sport}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[28px]">{plan.name}</h2>
            <p className="mt-3 text-[28px]">
              {plan.price} <span className="text-[13px] opacity-70">{plan.period}</span>
            </p>
            <ul className={`mt-4 space-y-2 text-[13px] ${plan.featured ? "text-white/80" : "text-[#4d5a52]"}`}>
              {plan.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link
              href="/new/visit"
              className={`mt-6 inline-flex border px-4 py-2 text-[12px] uppercase tracking-[0.14em] ${
                plan.featured ? "border-[#f4f0e6] text-[#f4f0e6]" : "border-[#14211b] text-[#14211b]"
              }`}
            >
              Ask about membership
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-8 space-y-2 text-[13px] leading-relaxed text-[#4d5a52]">
        <p>
          Tennis, per court, per hour: {COURT_RATES.tennis.member}. Non-member {COURT_RATES.tennis.guest}.
        </p>
        <p>
          Pickleball, per court, per hour: {COURT_RATES.pickleball.member}. Non-member {COURT_RATES.pickleball.guest}.
        </p>
        <p>One rate, all day.</p>
        <p>Non-members book one day ahead. Guests of members: two complimentary visits, then $10.</p>
      </div>
      <p className="mt-3 text-[13px] text-[#4d5a52]">
        Members may{" "}
        <Link href="/new/member" className="underline">
          sign in
        </Link>{" "}
        to see the membership and the hours already booked.
      </p>
    </main>
  );
}
