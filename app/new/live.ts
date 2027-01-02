import { DAYS, SPRING_SCHEDULE, type Session } from "./club";

export const COURT_IDS = ["T1", "T2", "T3", "T4", "P1", "P2", "P3", "P4"] as const;
export type CourtId = (typeof COURT_IDS)[number];

export function minutesFromLabel(label: string) {
  const match = label.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!match) return 0;
  let hour = Number(match[1]);
  const minute = Number(match[2] ?? "0");
  const meridiem = match[3].toUpperCase();
  if (meridiem === "PM" && hour !== 12) hour += 12;
  if (meridiem === "AM" && hour === 12) hour = 0;
  return hour * 60 + minute;
}

export function courtsIn(label: string): CourtId[] {
  const courts: CourtId[] = [];
  for (const part of label.split("·")) {
    const chunk = part.trim();
    const range = chunk.match(/^([TP])(\d)\s*[–-]\s*\1?(\d)$/i);
    if (range) {
      const prefix = range[1].toUpperCase();
      const start = Number(range[2]);
      const end = Number(range[3]);
      for (let n = start; n <= end; n += 1) {
        courts.push(`${prefix}${n}` as CourtId);
      }
      continue;
    }
    const single = chunk.match(/^([TP]\d)$/i);
    if (single) courts.push(single[1].toUpperCase() as CourtId);
  }
  return courts;
}

export function sessionsOn(day: number) {
  return SPRING_SCHEDULE.filter((session) => session.day === day).sort(
    (a, b) => minutesFromLabel(a.start) - minutesFromLabel(b.start)
  );
}

export function sessionIsLive(session: Session, nowMinutes: number) {
  return nowMinutes >= minutesFromLabel(session.start) && nowMinutes < minutesFromLabel(session.end);
}

export function formatClock(date: Date) {
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export function dayName(date: Date) {
  return DAYS[date.getDay()];
}

export type CourtState = {
  id: CourtId;
  sport: "tennis" | "pickleball";
  session: Session | null;
  next: Session | null;
};

export function courtStates(date: Date): CourtState[] {
  const day = date.getDay();
  const nowMinutes = date.getHours() * 60 + date.getMinutes();
  const today = sessionsOn(day);

  return COURT_IDS.map((id) => {
    const sport = id.startsWith("T") ? "tennis" : "pickleball";
    const onCourt = today.filter((session) => courtsIn(session.courts).includes(id));
    const session = onCourt.find((item) => sessionIsLive(item, nowMinutes)) ?? null;
    const next =
      onCourt.find((item) => minutesFromLabel(item.start) > nowMinutes) ??
      null;
    return { id, sport, session, next };
  });
}

export function liveSessions(date: Date) {
  const nowMinutes = date.getHours() * 60 + date.getMinutes();
  return sessionsOn(date.getDay()).filter((session) => sessionIsLive(session, nowMinutes));
}

export function upcomingSessions(date: Date, limit = 4) {
  const nowMinutes = date.getHours() * 60 + date.getMinutes();
  return sessionsOn(date.getDay())
    .filter((session) => minutesFromLabel(session.start) > nowMinutes)
    .slice(0, limit);
}
