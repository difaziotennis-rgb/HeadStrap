export const CLUB = {
  name: "Ellington Racquet Club",
  short: "ERC",
  tagline: "Indoor tennis and pickleball on Lower Butcher Road",
  address: "55 Lower Butcher Road",
  city: "Ellington, CT 06029",
  phone: "860-962-9641",
  phoneHref: "tel:+18609629641",
  email: "info@ellingtonracquetclub.com",
  instagram: "@EllingtonRacquetClub",
  mapsUrl: "https://maps.google.com/?q=Ellington+Racquet+Club+55+Lower+Butcher+Road+Ellington+CT",
  courts: "4 indoor tennis · 4 indoor pickleball",
  size: "44,880 sq ft",
  season: "Spring 2027",
  seasonDates: "April 5 – June 13, 2027",
  hours: "7:30 AM – 10:00 PM daily",
  towns: [
    "Ellington",
    "Vernon",
    "Tolland",
    "Somers",
    "Stafford",
    "Enfield",
    "South Windsor",
    "East Windsor",
    "Willington",
  ],
} as const;

export const NAV = [
  { href: "/new/schedule", label: "Schedule" },
  { href: "/new/juniors", label: "Juniors" },
  { href: "/new/tennis", label: "Tennis" },
  { href: "/new/lessons", label: "Lessons" },
  { href: "/new/pickleball", label: "Pickleball" },
  { href: "/new/membership", label: "Membership" },
  { href: "/new/events", label: "Events" },
  { href: "/new/book", label: "Book" },
] as const;

export const COURT_RATES = {
  tennis: {
    member: "$45",
    guest: "$55",
  },
  pickleball: {
    member: "$25",
    guest: "$35",
  },
} as const;

export const MEMBERSHIPS = [
  {
    id: "adult",
    name: "Adult",
    sport: "Tennis & pickleball",
    price: "$599",
    period: "per year",
    featured: true,
    points: [
      "Tennis $45",
      "Pickleball $25",
      "Book 14 days ahead",
      "Permanent court time eligible",
    ],
  },
  {
    id: "junior",
    name: "Junior",
    sport: "Tennis & pickleball",
    price: "$249",
    period: "ages 3–18",
    featured: false,
    points: [
      "Tennis $45",
      "Pickleball $25",
      "Junior pathway priority",
      "Book 14 days ahead",
    ],
  },
] as const;

export type Sport = "tennis" | "pickleball" | "both";
export type Audience = "junior" | "adult" | "all";

export type Session = {
  day: number;
  start: string;
  end: string;
  name: string;
  sport: Sport;
  audience: Audience;
  level: string;
  memberPrice: string;
  price: string;
  courts: string;
};

function memberRate(nonMemberPrice: string) {
  const amount = Number(nonMemberPrice.replace("$", ""));
  return `$${Math.round(amount * 0.8)}`;
}

export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

const SPRING_SESSIONS: (Omit<Session, "memberPrice"> & { memberPrice?: string })[] = [
  { day: 1, start: "7:30 AM", end: "8:30 AM", name: "Early Bird Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$15", courts: "T1–T2" },
  { day: 1, start: "7:30 AM", end: "9:00 AM", name: "Pickleball Sunrise Open Play", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 1, start: "9:00 AM", end: "10:30 AM", name: "Ladies Clinic", sport: "tennis", audience: "adult", level: "2.5–3.0", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 1, start: "10:30 AM", end: "12:00 PM", name: "Adult 3.0 Clinic", sport: "tennis", audience: "adult", level: "3.0", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 1, start: "9:00 AM", end: "10:30 AM", name: "Pickleball 3.0 Drill", sport: "pickleball", audience: "adult", level: "3.0", price: "$20", courts: "P1–P2" },
  { day: 1, start: "12:00 PM", end: "1:30 PM", name: "Midday Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 1, start: "3:30 PM", end: "4:30 PM", name: "Red Ball", sport: "tennis", audience: "junior", level: "Ages 5–7", price: "$32", courts: "T3" },
  { day: 1, start: "4:30 PM", end: "5:30 PM", name: "Orange Ball", sport: "tennis", audience: "junior", level: "Ages 8–10", price: "$34", courts: "T3–T4" },
  { day: 1, start: "5:30 PM", end: "7:00 PM", name: "Green Dot", sport: "tennis", audience: "junior", level: "Ages 9–12", price: "$38", courts: "T3–T4" },
  { day: 1, start: "7:00 PM", end: "8:00 PM", name: "Welcome to Tennis", sport: "tennis", audience: "adult", level: "Beginner", price: "$30", courts: "T1" },
  { day: 1, start: "7:00 PM", end: "8:30 PM", name: "Pickleball Beginner Clinic", sport: "pickleball", audience: "adult", level: "2.5", price: "$20", courts: "P1–P2" },
  { day: 1, start: "8:00 PM", end: "10:00 PM", name: "Monday Night Tennis Social", sport: "tennis", audience: "adult", level: "All levels", price: "$20", courts: "T2–T4" },

  { day: 2, start: "7:30 AM", end: "9:00 AM", name: "Pickleball Sunrise Open Play", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 2, start: "9:00 AM", end: "10:30 AM", name: "Adult 2.5 Skills", sport: "tennis", audience: "adult", level: "2.5", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 2, start: "9:00 AM", end: "10:30 AM", name: "Pickleball Live Ball", sport: "pickleball", audience: "adult", level: "3.0–3.5", price: "$20", courts: "P1–P2" },
  { day: 2, start: "10:30 AM", end: "12:00 PM", name: "Ladies Clinic", sport: "tennis", audience: "adult", level: "3.0", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 2, start: "12:00 PM", end: "1:30 PM", name: "Ladies Doubles", sport: "tennis", audience: "adult", level: "3.0+", price: "$20", courts: "T1–T2" },
  { day: 2, start: "3:30 PM", end: "5:00 PM", name: "Yellow Ball", sport: "tennis", audience: "junior", level: "Ages 11–14", price: "$40", courts: "T3–T4" },
  { day: 2, start: "4:00 PM", end: "5:30 PM", name: "Junior Pickleball Pathway", sport: "pickleball", audience: "junior", level: "Ages 9–14", price: "$20", courts: "P3–P4" },
  { day: 2, start: "5:00 PM", end: "6:30 PM", name: "High Performance Juniors", sport: "tennis", audience: "junior", level: "Tournament", price: "$48", courts: "T1–T2" },
  { day: 2, start: "6:30 PM", end: "8:00 PM", name: "Ladies Clinic", sport: "tennis", audience: "adult", level: "3.0+", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 2, start: "6:30 PM", end: "7:30 PM", name: "Adult 3.0 Point Play", sport: "tennis", audience: "adult", level: "3.0", price: "$36", courts: "T3–T4" },
  { day: 2, start: "6:30 PM", end: "8:00 PM", name: "Pickleball 3.5 Strategy", sport: "pickleball", audience: "adult", level: "3.5", price: "$20", courts: "P1–P2" },
  { day: 2, start: "8:00 PM", end: "10:00 PM", name: "Advanced Tennis Social", sport: "tennis", audience: "adult", level: "3.5+", price: "$20", courts: "T1–T2" },

  { day: 3, start: "7:30 AM", end: "8:30 AM", name: "Early Bird Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$15", courts: "T1–T2" },
  { day: 3, start: "9:00 AM", end: "10:30 AM", name: "Ladies Clinic", sport: "tennis", audience: "adult", level: "3.0–3.5", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 3, start: "10:30 AM", end: "12:00 PM", name: "Women's Morning Social", sport: "tennis", audience: "adult", level: "2.5–3.5", price: "$20", courts: "T1–T3" },
  { day: 3, start: "9:00 AM", end: "10:30 AM", name: "Pickleball Morning Open", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 3, start: "12:00 PM", end: "1:00 PM", name: "Serve Lab", sport: "tennis", audience: "adult", level: "All levels", price: "$30", courts: "T4" },
  { day: 3, start: "3:30 PM", end: "4:30 PM", name: "Red Ball", sport: "tennis", audience: "junior", level: "Ages 5–7", price: "$32", courts: "T3" },
  { day: 3, start: "4:30 PM", end: "5:30 PM", name: "Orange Ball", sport: "tennis", audience: "junior", level: "Ages 8–10", price: "$34", courts: "T3–T4" },
  { day: 3, start: "5:30 PM", end: "7:00 PM", name: "Youth Yellow Ball", sport: "tennis", audience: "junior", level: "Ages 11–14", price: "$40", courts: "T3–T4" },
  { day: 3, start: "6:30 PM", end: "8:30 PM", name: "Men's Singles Ladder", sport: "tennis", audience: "adult", level: "3.0+", price: "$24", courts: "T1–T2" },
  { day: 3, start: "7:00 PM", end: "8:30 PM", name: "Pickleball League Night", sport: "pickleball", audience: "adult", level: "3.0+", price: "$20", courts: "P1–P4" },
  { day: 3, start: "8:30 PM", end: "10:00 PM", name: "Late Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },

  { day: 4, start: "7:30 AM", end: "9:00 AM", name: "Pickleball Sunrise Open Play", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 4, start: "9:00 AM", end: "10:30 AM", name: "Adult 3.5 Doubles Training", sport: "tennis", audience: "adult", level: "3.5", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 4, start: "10:30 AM", end: "12:00 PM", name: "Ladies Clinic", sport: "tennis", audience: "adult", level: "3.5", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 4, start: "9:00 AM", end: "10:30 AM", name: "Pickleball Dink & Reset", sport: "pickleball", audience: "adult", level: "3.0", price: "$20", courts: "P1–P2" },
  { day: 4, start: "12:00 PM", end: "1:30 PM", name: "Midday Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 4, start: "3:30 PM", end: "5:00 PM", name: "Green Dot", sport: "tennis", audience: "junior", level: "Ages 9–12", price: "$38", courts: "T3–T4" },
  { day: 4, start: "4:00 PM", end: "5:30 PM", name: "Junior Pickleball Pathway", sport: "pickleball", audience: "junior", level: "Ages 9–14", price: "$20", courts: "P3–P4" },
  { day: 4, start: "5:00 PM", end: "6:30 PM", name: "High Performance Juniors", sport: "tennis", audience: "junior", level: "Tournament", price: "$48", courts: "T1–T2" },
  { day: 4, start: "6:30 PM", end: "8:00 PM", name: "Ladies Clinic", sport: "tennis", audience: "adult", level: "2.5–3.0", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 4, start: "6:30 PM", end: "7:30 PM", name: "Adult 2.5 Live Ball", sport: "tennis", audience: "adult", level: "2.5", price: "$34", courts: "T3" },
  { day: 4, start: "6:30 PM", end: "8:00 PM", name: "Pickleball 4.0 Drill", sport: "pickleball", audience: "adult", level: "4.0", price: "$20", courts: "P1–P2" },
  { day: 4, start: "8:00 PM", end: "10:00 PM", name: "Thursday Night Mixed", sport: "tennis", audience: "adult", level: "3.0+", price: "$20", courts: "T1–T4" },

  { day: 5, start: "7:30 AM", end: "8:30 AM", name: "Early Bird Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$15", courts: "T1–T2" },
  { day: 5, start: "9:00 AM", end: "10:30 AM", name: "Doubles Training 3.0", sport: "tennis", audience: "adult", level: "3.0", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 5, start: "10:30 AM", end: "12:00 PM", name: "Ladies Clinic", sport: "tennis", audience: "adult", level: "2.5–3.5", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 5, start: "9:00 AM", end: "10:30 AM", name: "Pickleball Live Ball", sport: "pickleball", audience: "adult", level: "3.0–3.5", price: "$20", courts: "P1–P2" },
  { day: 5, start: "12:00 PM", end: "1:30 PM", name: "Lunch Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 5, start: "3:30 PM", end: "5:00 PM", name: "Friday Junior Match Play", sport: "tennis", audience: "junior", level: "Green / Yellow", price: "$28", courts: "T3–T4" },
  { day: 5, start: "5:00 PM", end: "6:30 PM", name: "Junior Pickleball Games", sport: "pickleball", audience: "junior", level: "Ages 10–16", price: "$20", courts: "P3–P4" },
  { day: 5, start: "6:00 PM", end: "8:00 PM", name: "Friday Evening Social", sport: "tennis", audience: "adult", level: "All levels", price: "$20", courts: "T1–T3" },
  { day: 5, start: "8:00 PM", end: "10:00 PM", name: "Friday Pickleball Mixer", sport: "pickleball", audience: "adult", level: "All levels", price: "$5", courts: "P1–P4" },

  { day: 6, start: "8:00 AM", end: "9:00 AM", name: "Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$15", courts: "T1–T2" },
  { day: 6, start: "8:00 AM", end: "9:00 AM", name: "Pickleball Clinic", sport: "pickleball", audience: "adult", level: "2.5", price: "$20", courts: "P1–P2" },
  { day: 6, start: "9:00 AM", end: "10:30 AM", name: "Adult Clinic", sport: "tennis", audience: "adult", level: "Rallyability required", memberPrice: "$50", price: "$60", courts: "T1–T4" },
  { day: 6, start: "9:00 AM", end: "10:30 AM", name: "Saturday Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 6, start: "10:30 AM", end: "12:00 PM", name: "Beginner Tennis", sport: "tennis", audience: "adult", level: "Beginner", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 6, start: "10:30 AM", end: "11:30 AM", name: "Red Ball", sport: "tennis", audience: "junior", level: "Ages 5–7", price: "$32", courts: "T3–T4" },
  { day: 6, start: "11:30 AM", end: "12:30 PM", name: "Orange Ball", sport: "tennis", audience: "junior", level: "Ages 8–10", price: "$34", courts: "T3–T4" },
  { day: 6, start: "12:00 PM", end: "1:30 PM", name: "Adult 3.5 Skills", sport: "tennis", audience: "adult", level: "3.5", memberPrice: "$50", price: "$60", courts: "T1–T2" },
  { day: 6, start: "12:30 PM", end: "2:00 PM", name: "Green Dot", sport: "tennis", audience: "junior", level: "Ages 9–12", price: "$38", courts: "T3–T4" },
  { day: 6, start: "2:00 PM", end: "3:30 PM", name: "Yellow Ball", sport: "tennis", audience: "junior", level: "Ages 11–14", price: "$40", courts: "T3–T4" },
  { day: 6, start: "2:00 PM", end: "3:30 PM", name: "Family Pickleball Hour", sport: "pickleball", audience: "all", level: "All ages", price: "$5", courts: "P1–P4" },
  { day: 6, start: "3:30 PM", end: "5:00 PM", name: "High Performance Match Play", sport: "tennis", audience: "junior", level: "Tournament", price: "$42", courts: "T1–T2" },
  { day: 6, start: "3:30 PM", end: "5:00 PM", name: "Junior Pickleball", sport: "pickleball", audience: "junior", level: "Ages 8–14", price: "$20", courts: "P3–P4" },
  { day: 6, start: "5:00 PM", end: "7:00 PM", name: "Saturday Night Pickleball", sport: "pickleball", audience: "adult", level: "All levels", price: "$5", courts: "P1–P4" },

  { day: 0, start: "8:00 AM", end: "9:00 AM", name: "Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$15", courts: "T1–T2" },
  { day: 0, start: "8:00 AM", end: "9:00 AM", name: "Pickleball Clinic", sport: "pickleball", audience: "adult", level: "2.5", price: "$20", courts: "P1–P2" },
  { day: 0, start: "9:00 AM", end: "10:30 AM", name: "Adult Clinic", sport: "tennis", audience: "adult", level: "Rallyability required", memberPrice: "$50", price: "$60", courts: "T1–T4" },
  { day: 0, start: "9:00 AM", end: "10:30 AM", name: "Sunday Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 0, start: "10:30 AM", end: "12:00 PM", name: "Beginner Tennis", sport: "tennis", audience: "adult", level: "Beginner", memberPrice: "$50", price: "$60", courts: "T3–T4" },
  { day: 0, start: "10:30 AM", end: "12:00 PM", name: "Junior Team Practice", sport: "tennis", audience: "junior", level: "Yellow / HP", price: "$36", courts: "T1–T2" },
  { day: 0, start: "12:30 PM", end: "2:00 PM", name: "Pickleball Round Robin", sport: "pickleball", audience: "adult", level: "3.0+", price: "$20", courts: "P1–P4" },
  { day: 0, start: "2:00 PM", end: "4:00 PM", name: "Sunday Afternoon Social", sport: "tennis", audience: "adult", level: "All levels", price: "$20", courts: "T1–T4" },
  { day: 0, start: "4:00 PM", end: "6:00 PM", name: "Sunday Pickleball Social", sport: "pickleball", audience: "adult", level: "All levels", price: "$5", courts: "P1–P4" },
  { day: 0, start: "6:00 PM", end: "8:00 PM", name: "Club Doubles Night", sport: "both", audience: "adult", level: "All levels", price: "$20", courts: "T1–T2 · P1–P2" },
];

export const SPRING_SCHEDULE: Session[] = SPRING_SESSIONS.map((session) => ({
  ...session,
  memberPrice: session.memberPrice ?? memberRate(session.price),
}));

export const JUNIOR_PATH = [
  { name: "Red Ball", ages: "5–7", copy: "A smaller court, a foam ball, and the first rally." },
  { name: "Orange Ball", ages: "8–10", copy: "Longer rallies, scoring, and the first real points." },
  { name: "Green Dot", ages: "9–12", copy: "Match play on a full court, with a slower ball." },
  { name: "Yellow Ball", ages: "11–14", copy: "A regulation ball, serve patterns, and local match play." },
  { name: "High Performance", ages: "12–18", copy: "Tournament training, with more volume and a competitive week." },
] as const;

export const EVENTS = [
  { date: "Apr 10", title: "Spring Opening Mixer", detail: "The first night of the indoor season" },
  { date: "Apr 24", title: "Junior Spring Kickoff", detail: "Pathway evaluations, then a parent evening" },
  { date: "May 15", title: "Friday Night Lights", detail: "Club doubles under the indoor lights" },
  { date: "May 29", title: "Memorial Day Pickleball Classic", detail: "A round robin that runs all afternoon" },
  { date: "Summer", title: "Club Championships", detail: "Men’s singles, women’s singles, doubles, and the junior championship" },
  { date: "Dec 18", title: "Holiday Tournament", detail: "Round-robin doubles. Anyone can play." },
] as const;

export const CHAMPIONSHIP_DRAWS = [
  { name: "Men’s singles", detail: "Drawn through to the final." },
  { name: "Women’s singles", detail: "Played through the summer." },
  { name: "Doubles", detail: "Partners enter together." },
  { name: "Junior club championship", detail: "Junior singles, drawn by age." },
] as const;

export const HOLIDAY_TOURNAMENT = {
  date: "December 18",
  time: "Saturday · 4:00–8:00 PM",
  memberPrice: "$36",
  guestPrice: "$45",
} as const;

export type SessionDetail = {
  copy: string;
  who: string;
  expect: string;
};

const SESSION_DETAILS: Record<string, SessionDetail> = {
  "Early Bird Cardio Tennis": {
    copy: "An hour of movement before the drive. The ball stays in play, and the court stays busy.",
    who: "Adults at 3.0 and above.",
    expect: "Footwork, live feeds, and a full hour of movement.",
  },
  "Cardio Tennis": {
    copy: "A one-hour start to the weekend. Fast feeds and short points.",
    who: "Adults at 3.0 and above.",
    expect: "Cardio first. Rally second. Done by nine.",
  },
  "Adult Clinic": {
    copy: "The weekend clinic, with the ball in play and a pro on every pattern.",
    who: "Adults with rallyability.",
    expect: "Structured and fun point play and games.",
  },
  "Beginner Tennis": {
    copy: "A first rally, a first serve, a first clinic back on court.",
    who: "Adults starting, or starting again.",
    expect: "Clear instruction, slower balls, and time to find the court.",
  },
  "Welcome to Tennis": {
    copy: "Monday night for a first class. The grips, the ready position, and a first rally.",
    who: "Adults new to the game, or returning after time away.",
    expect: "The basics, on one court.",
  },
  "Adult 2.5 Skills": {
    copy: "Tuesday at nine, for players building a rally. Contact, direction, and a few more balls in.",
    who: "Adults around 2.5.",
    expect: "Drills that lead into short points.",
  },
  "Adult 3.0 Clinic": {
    copy: "Monday at 10:30. Consistency, footwork, and the first patterns of the point.",
    who: "Adults around 3.0.",
    expect: "A coached hour and a half, then points.",
  },
  "Adult 2.5 Live Ball": {
    copy: "Live feeds and simple patterns for players who can keep a ball in play.",
    who: "Adults around 2.5.",
    expect: "Live feeds and short points.",
  },
  "Adult 3.0 Point Play": {
    copy: "Points with a purpose. Serve, return, and the first ball after.",
    who: "Adults around 3.0.",
    expect: "Coached points, then a chance to play them out.",
  },
  "Adult 3.5 Skills": {
    copy: "Saturday after the morning clinic. Cleaner patterns, and a higher ball.",
    who: "Adults around 3.5.",
    expect: "Skill work that shows up in the next match.",
  },
  "Adult 3.5 Doubles Training": {
    copy: "Doubles patterns at a quicker pace. Serve, return, and the net.",
    who: "Adults around 3.5.",
    expect: "Partner patterns, then live doubles.",
  },
  "Doubles Training 3.0": {
    copy: "Friday morning doubles. Positioning, the first volley, and a calmer middle.",
    who: "Adults around 3.0.",
    expect: "Patterns you can take into Friday night.",
  },
  "Ladies Clinic": {
    copy: "A clinic for women. Stroke work first, then points, with a pro on the court.",
    who: "Women, at the level listed for that hour.",
    expect: "Ninety minutes of coaching, then a few points.",
  },
  "Ladies Doubles": {
    copy: "Tuesday at noon. Doubles for women, with partners rotating.",
    who: "Women at 3.0 and above.",
    expect: "Live doubles, lightly coached.",
  },
  "Serve Lab": {
    copy: "One court, one shot. Toss, contact, and a serve you can trust.",
    who: "Adults at any level.",
    expect: "Repetition, then a few serves under a little pressure.",
  },
  "Women's Morning Social": {
    copy: "Wednesday after the ladies clinic. A standing game, with room to settle in.",
    who: "Women from 2.5 to 3.5.",
    expect: "Rotating partners and an hour and a half of play.",
  },
  "Men's Singles Ladder": {
    copy: "Wednesday night singles. Challenge matches and a place on the ladder.",
    who: "Men at 3.0 and above.",
    expect: "Challenge matches and a clear place on the board.",
  },
  "Monday Night Tennis Social": {
    copy: "The week opens with doubles under the lights.",
    who: "Adults at any level who can keep a social rally.",
    expect: "Rotating partners and an easy first night.",
  },
  "Advanced Tennis Social": {
    copy: "Tuesday night for players who want the ball to stay fast.",
    who: "Adults at 3.5 and above.",
    expect: "Competitive doubles, little instruction.",
  },
  "Thursday Night Mixed": {
    copy: "Four courts, mixed partners, and the late indoor hour.",
    who: "Adults at 3.0 and above.",
    expect: "A full club night of doubles.",
  },
  "Friday Evening Social": {
    copy: "Friday tennis until eight. Social doubles to close the week.",
    who: "Adults at any level who can play doubles.",
    expect: "Partners rotate through the evening.",
  },
  "Sunday Afternoon Social": {
    copy: "Sunday tennis in the afternoon. Four courts, open to the club.",
    who: "Adults at any level who can play doubles.",
    expect: "Social play, then the rest of the day.",
  },
  "Club Doubles Night": {
    copy: "Sunday night on tennis and pickleball. One building, two games.",
    who: "Adults at any level.",
    expect: "Doubles on both sides of the club.",
  },
  "Red Ball": {
    copy: "The first clinic. Foam balls, smaller courts, and the habits that last.",
    who: "Juniors ages 5–7.",
    expect: "Ready position, a short rally, and a class that feels like play.",
  },
  "Orange Ball": {
    copy: "Fuller swings and the first real scoring.",
    who: "Juniors ages 8–10.",
    expect: "Games, movement, and a ball that starts to travel.",
  },
  "Green Dot": {
    copy: "A slower ball on a full court. Patterns become clearer.",
    who: "Juniors ages 9–12.",
    expect: "Match play with room to build the point.",
  },
  "Yellow Ball": {
    copy: "Regulation tennis. Serve patterns, and the jump toward local match play.",
    who: "Juniors ages 11–14.",
    expect: "A full court, a real ball, and coached points.",
  },
  "Youth Yellow Ball": {
    copy: "Wednesday yellow ball. Regulation tennis after school.",
    who: "Juniors ages 11–14.",
    expect: "Serve, rally, and points that count.",
  },
  "High Performance Juniors": {
    copy: "Tournament training. More volume, and a competitive week.",
    who: "Juniors on a tournament path.",
    expect: "Hard courts, video when it helps, and match intensity.",
  },
  "High Performance Match Play": {
    copy: "Saturday match play for juniors who already compete.",
    who: "Tournament juniors.",
    expect: "Sets, score, and a pro watching the patterns.",
  },
  "Friday Junior Match Play": {
    copy: "Friday points for Green Dot and Yellow players.",
    who: "Juniors ready to play matches.",
    expect: "Supervised match play.",
  },
  "Junior Team Practice": {
    copy: "Sunday team practice at 10:30.",
    who: "Yellow Ball and High Performance juniors.",
    expect: "Team patterns, then live points.",
  },
  "Junior Pickleball Pathway": {
    copy: "After-school pickleball for juniors learning the court.",
    who: "Juniors ages 9–14.",
    expect: "Dinks, serves, and short games.",
  },
  "Junior Pickleball": {
    copy: "Saturday junior pickleball, after the family hour.",
    who: "Juniors ages 8–14.",
    expect: "A coached hour on the pickleball courts.",
  },
  "Junior Pickleball Games": {
    copy: "Friday junior games. More play, less drill.",
    who: "Juniors ages 10–16.",
    expect: "Games with a pro nearby.",
  },
  "Pickleball Clinic": {
    copy: "A weekend clinic at eight, before the adult tennis morning.",
    who: "Adults around 2.5.",
    expect: "One coached hour, then open play at nine.",
  },
  "Pickleball Beginner Clinic": {
    copy: "Monday night for a first paddle. Serve, return, and a kitchen that makes sense.",
    who: "Adults new to pickleball.",
    expect: "The rules, the shots, and a short game.",
  },
  "Pickleball 3.0 Drill": {
    copy: "Monday morning drilling for players who already rally.",
    who: "Adults around 3.0.",
    expect: "Repetition on the shots that decide the point.",
  },
  "Pickleball Live Ball": {
    copy: "Live points with a coach watching the pattern.",
    who: "Adults from 3.0 to 3.5.",
    expect: "More play than feed.",
  },
  "Pickleball Dink & Reset": {
    copy: "The soft game. Dink, reset, and a calmer kitchen.",
    who: "Adults around 3.0.",
    expect: "Control first, then points.",
  },
  "Pickleball 3.5 Strategy": {
    copy: "Tuesday night strategy. Where the ball goes, and why.",
    who: "Adults around 3.5.",
    expect: "Patterns, then competitive points.",
  },
  "Pickleball 4.0 Drill": {
    copy: "Thursday drilling at a higher pace.",
    who: "Adults around 4.0.",
    expect: "Speed, hands, and fewer wasted balls.",
  },
  "Pickleball League Night": {
    copy: "Wednesday league. A standing night for players who want matches.",
    who: "Adults at 3.0 and above.",
    expect: "League play across the pickleball courts.",
  },
  "Pickleball Round Robin": {
    copy: "Sunday round robin. Partners change. The afternoon stays competitive.",
    who: "Adults at 3.0 and above.",
    expect: "Short matches and a clear rotation.",
  },
  "Pickleball Sunrise Open Play": {
    copy: "Open courts at 7:30. Arrive, rotate, and play.",
    who: "Players at any level.",
    expect: "Open play, with rotating partners.",
  },
  "Midday Pickleball Open": {
    copy: "A midday open session. An hour and a half on the pickleball courts.",
    who: "Players at any level.",
    expect: "Open play and rotating partners.",
  },
  "Lunch Pickleball Open": {
    copy: "Friday midday open play.",
    who: "Players at any level.",
    expect: "A lunch-hour game, then back to the day.",
  },
  "Pickleball Morning Open": {
    copy: "Wednesday morning open play.",
    who: "Players at any level.",
    expect: "Open courts and an easy rotation.",
  },
  "Late Pickleball Open": {
    copy: "Wednesday after league. Late open play until ten.",
    who: "Players at any level.",
    expect: "Open courts at the end of the night.",
  },
  "Saturday Pickleball Open": {
    copy: "Saturday open play at nine.",
    who: "Players at any level.",
    expect: "Open courts until 10:30.",
  },
  "Sunday Pickleball Open": {
    copy: "Sunday open play at nine.",
    who: "Players at any level.",
    expect: "Open courts until 10:30.",
  },
  "Family Pickleball Hour": {
    copy: "Saturday for families. Shared courts, easy games, and room for every age.",
    who: "All ages.",
    expect: "Shared courts and easy games.",
  },
  "Saturday Night Pickleball": {
    copy: "Saturday night on the pickleball courts.",
    who: "Adults at any level.",
    expect: "Social play under the lights.",
  },
  "Sunday Pickleball Social": {
    copy: "Sunday late-afternoon pickleball.",
    who: "Adults at any level.",
    expect: "Social games before club night.",
  },
  "Friday Pickleball Mixer": {
    copy: "Friday after tennis. A mixer to close the pickleball week.",
    who: "Adults at any level.",
    expect: "Rotating partners until ten.",
  },
};

export function sessionDetail(session: Pick<Session, "name" | "level" | "audience" | "sport">): SessionDetail {
  return (
    SESSION_DETAILS[session.name] ?? {
      copy: `${session.name} on the ${session.sport === "both" ? "tennis and pickleball" : session.sport} courts.`,
      who: session.audience === "junior" ? `Juniors · ${session.level}` : `Players · ${session.level}`,
      expect: "A coached session on the club schedule.",
    }
  );
}
