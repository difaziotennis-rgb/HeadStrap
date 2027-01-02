import type { Session } from "./club";

export function SessionPrice({
  session,
  tone = "light",
}: {
  session: Pick<Session, "memberPrice" | "price">;
  tone?: "light" | "dark";
}) {
  const memberClass = tone === "dark" ? "text-[#d8c7a2]" : "text-[#14211b]";
  const guestClass = tone === "dark" ? "text-white/55" : "text-[#6d7a70]";

  return (
    <p className="text-right leading-tight">
      <span className={`block text-[14px] font-medium ${memberClass}`}>{session.memberPrice}</span>
      <span className={`block text-[11px] ${guestClass}`}>member</span>
      <span className={`mt-1 block text-[12px] ${guestClass}`}>{session.price} non-member</span>
    </p>
  );
}
