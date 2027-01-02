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
  hours: "6:30 AM – 10:00 PM daily",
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
  { href: "/new/pickleball", label: "Pickleball" },
  { href: "/new/membership", label: "Membership" },
  { href: "/new/events", label: "Events" },
  { href: "/new/book", label: "Book" },
] as const;

export const MEMBERSHIPS = [
  {
    id: "all-year",
    name: "Club Year-Round",
    sport: "Tennis & pickleball",
    price: "$599",
    period: "per year",
    featured: true,
    points: [
      "No court fees May 1 – Sept 30",
      "Member rates $25 prime / $18 non-prime",
      "Book 14 days ahead",
      "Permanent court time eligible",
    ],
  },
  {
    id: "tennis-winter",
    name: "Tennis Winter",
    sport: "Tennis",
    price: "$499",
    period: "Oct – Apr",
    featured: false,
    points: ["Member court rates", "Book 7 days ahead", "Programs and socials", "Guest privileges"],
  },
  {
    id: "pb-year",
    name: "Pickleball Year-Round",
    sport: "Pickleball",
    price: "$299",
    period: "per year",
    featured: false,
    points: ["No court fees May 1 – Sept 30", "Member rates", "Book 14 days ahead", "Leagues and open play"],
  },
  {
    id: "pb-winter",
    name: "Pickleball Winter",
    sport: "Pickleball",
    price: "$199",
    period: "Oct – Apr",
    featured: false,
    points: ["Member court rates", "Book 7 days ahead", "Open play and clinics", "Guest privileges"],
  },
  {
    id: "jr-all",
    name: "Junior Year-Round",
    sport: "Tennis & pickleball",
    price: "$249",
    period: "ages 3–18",
    featured: false,
    points: ["Member court rates", "Junior pathway priority", "Book 14 days ahead", "No summer court fees"],
  },
  {
    id: "jr-pb",
    name: "Junior Pickleball",
    sport: "Pickleball",
    price: "$149",
    period: "ages 3–18",
    featured: false,
    points: ["Member pickleball rates", "Junior open play", "Book 14 days ahead", "No summer court fees"],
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

const SPRING_SESSIONS: Omit<Session, "memberPrice">[] = [
  { day: 1, start: "6:30 AM", end: "7:30 AM", name: "Early Bird Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$28", courts: "T1–T2" },
  { day: 1, start: "6:30 AM", end: "8:00 AM", name: "Pickleball Sunrise Open Play", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 1, start: "9:00 AM", end: "10:30 AM", name: "Ladies Doubles Lab", sport: "tennis", audience: "adult", level: "3.0+", price: "$36", courts: "T1–T2" },
  { day: 1, start: "9:00 AM", end: "10:30 AM", name: "Pickleball 3.0 Drill", sport: "pickleball", audience: "adult", level: "3.0", price: "$32", courts: "P1–P2" },
  { day: 1, start: "12:00 PM", end: "1:30 PM", name: "Midday Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 1, start: "3:30 PM", end: "4:30 PM", name: "Red Ball", sport: "tennis", audience: "junior", level: "Ages 5–7", price: "$32", courts: "T3" },
  { day: 1, start: "4:30 PM", end: "5:30 PM", name: "Orange Ball", sport: "tennis", audience: "junior", level: "Ages 8–10", price: "$34", courts: "T3–T4" },
  { day: 1, start: "5:30 PM", end: "7:00 PM", name: "Green Dot", sport: "tennis", audience: "junior", level: "Ages 9–12", price: "$38", courts: "T3–T4" },
  { day: 1, start: "7:00 PM", end: "8:00 PM", name: "Welcome to Tennis", sport: "tennis", audience: "adult", level: "Beginner", price: "$30", courts: "T1" },
  { day: 1, start: "7:00 PM", end: "8:30 PM", name: "Pickleball Beginner Clinic", sport: "pickleball", audience: "adult", level: "2.5", price: "$32", courts: "P1–P2" },
  { day: 1, start: "8:00 PM", end: "10:00 PM", name: "Monday Night Tennis Social", sport: "tennis", audience: "adult", level: "All levels", price: "$20", courts: "T2–T4" },

  { day: 2, start: "6:30 AM", end: "8:00 AM", name: "Pickleball Sunrise Open Play", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 2, start: "8:30 AM", end: "10:00 AM", name: "Adult 2.5 Skills", sport: "tennis", audience: "adult", level: "2.5", price: "$34", courts: "T1–T2" },
  { day: 2, start: "9:00 AM", end: "10:30 AM", name: "Pickleball Live Ball", sport: "pickleball", audience: "adult", level: "3.0–3.5", price: "$32", courts: "P1–P2" },
  { day: 2, start: "12:00 PM", end: "1:30 PM", name: "Lunch Doubles", sport: "tennis", audience: "adult", level: "3.0+", price: "$22", courts: "T3–T4" },
  { day: 2, start: "3:30 PM", end: "5:00 PM", name: "Yellow Ball", sport: "tennis", audience: "junior", level: "Ages 11–14", price: "$40", courts: "T3–T4" },
  { day: 2, start: "4:00 PM", end: "5:30 PM", name: "Junior Pickleball Pathway", sport: "pickleball", audience: "junior", level: "Ages 9–14", price: "$30", courts: "P3–P4" },
  { day: 2, start: "5:00 PM", end: "6:30 PM", name: "High Performance Juniors", sport: "tennis", audience: "junior", level: "Tournament", price: "$48", courts: "T1–T2" },
  { day: 2, start: "6:30 PM", end: "7:30 PM", name: "Adult 3.0 Point Play", sport: "tennis", audience: "adult", level: "3.0", price: "$36", courts: "T3–T4" },
  { day: 2, start: "6:30 PM", end: "8:00 PM", name: "Pickleball 3.5 Strategy", sport: "pickleball", audience: "adult", level: "3.5", price: "$34", courts: "P1–P2" },
  { day: 2, start: "8:00 PM", end: "10:00 PM", name: "Advanced Tennis Social", sport: "tennis", audience: "adult", level: "3.5+", price: "$20", courts: "T1–T2" },

  { day: 3, start: "6:30 AM", end: "7:30 AM", name: "Early Bird Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$28", courts: "T1–T2" },
  { day: 3, start: "9:00 AM", end: "11:00 AM", name: "Women's Morning Social", sport: "tennis", audience: "adult", level: "2.5–3.5", price: "$20", courts: "T1–T3" },
  { day: 3, start: "9:00 AM", end: "10:30 AM", name: "Pickleball Morning Open", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 3, start: "12:00 PM", end: "1:00 PM", name: "Serve Lab", sport: "tennis", audience: "adult", level: "All levels", price: "$30", courts: "T4" },
  { day: 3, start: "3:30 PM", end: "4:30 PM", name: "Red Ball", sport: "tennis", audience: "junior", level: "Ages 5–7", price: "$32", courts: "T3" },
  { day: 3, start: "4:30 PM", end: "5:30 PM", name: "Orange Ball", sport: "tennis", audience: "junior", level: "Ages 8–10", price: "$34", courts: "T3–T4" },
  { day: 3, start: "5:30 PM", end: "7:00 PM", name: "Youth Yellow Ball", sport: "tennis", audience: "junior", level: "Ages 11–14", price: "$40", courts: "T3–T4" },
  { day: 3, start: "6:30 PM", end: "8:30 PM", name: "Men's Singles Ladder", sport: "tennis", audience: "adult", level: "3.0+", price: "$24", courts: "T1–T2" },
  { day: 3, start: "7:00 PM", end: "8:30 PM", name: "Pickleball League Night", sport: "pickleball", audience: "adult", level: "3.0+", price: "$22", courts: "P1–P4" },
  { day: 3, start: "8:30 PM", end: "10:00 PM", name: "Late Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },

  { day: 4, start: "6:30 AM", end: "8:00 AM", name: "Pickleball Sunrise Open Play", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 4, start: "8:30 AM", end: "10:00 AM", name: "Adult 3.5 Doubles Training", sport: "tennis", audience: "adult", level: "3.5", price: "$38", courts: "T1–T2" },
  { day: 4, start: "9:00 AM", end: "10:30 AM", name: "Pickleball Dink & Reset", sport: "pickleball", audience: "adult", level: "3.0", price: "$32", courts: "P1–P2" },
  { day: 4, start: "12:00 PM", end: "1:30 PM", name: "Midday Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 4, start: "3:30 PM", end: "5:00 PM", name: "Green Dot", sport: "tennis", audience: "junior", level: "Ages 9–12", price: "$38", courts: "T3–T4" },
  { day: 4, start: "4:00 PM", end: "5:30 PM", name: "Junior Pickleball Pathway", sport: "pickleball", audience: "junior", level: "Ages 9–14", price: "$30", courts: "P3–P4" },
  { day: 4, start: "5:00 PM", end: "6:30 PM", name: "High Performance Juniors", sport: "tennis", audience: "junior", level: "Tournament", price: "$48", courts: "T1–T2" },
  { day: 4, start: "6:30 PM", end: "7:30 PM", name: "Adult 2.5 Live Ball", sport: "tennis", audience: "adult", level: "2.5", price: "$34", courts: "T3" },
  { day: 4, start: "6:30 PM", end: "8:00 PM", name: "Pickleball 4.0 Drill", sport: "pickleball", audience: "adult", level: "4.0", price: "$36", courts: "P1–P2" },
  { day: 4, start: "8:00 PM", end: "10:00 PM", name: "Thursday Night Mixed", sport: "tennis", audience: "adult", level: "3.0+", price: "$20", courts: "T1–T4" },

  { day: 5, start: "6:30 AM", end: "7:30 AM", name: "Early Bird Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$28", courts: "T1–T2" },
  { day: 5, start: "9:00 AM", end: "10:30 AM", name: "Doubles Training 3.0", sport: "tennis", audience: "adult", level: "3.0", price: "$36", courts: "T1–T2" },
  { day: 5, start: "9:00 AM", end: "10:30 AM", name: "Pickleball Live Ball", sport: "pickleball", audience: "adult", level: "3.0–3.5", price: "$32", courts: "P1–P2" },
  { day: 5, start: "12:00 PM", end: "1:30 PM", name: "Lunch Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 5, start: "3:30 PM", end: "5:00 PM", name: "Friday Junior Match Play", sport: "tennis", audience: "junior", level: "Green / Yellow", price: "$28", courts: "T3–T4" },
  { day: 5, start: "5:00 PM", end: "6:30 PM", name: "Junior Pickleball Games", sport: "pickleball", audience: "junior", level: "Ages 10–16", price: "$26", courts: "P3–P4" },
  { day: 5, start: "6:00 PM", end: "8:00 PM", name: "Friday Evening Social", sport: "tennis", audience: "adult", level: "All levels", price: "$20", courts: "T1–T3" },
  { day: 5, start: "8:00 PM", end: "10:00 PM", name: "Friday Pickleball Mixer", sport: "pickleball", audience: "adult", level: "All levels", price: "$18", courts: "P1–P4" },

  { day: 6, start: "8:00 AM", end: "9:00 AM", name: "Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$28", courts: "T1–T2" },
  { day: 6, start: "8:00 AM", end: "9:00 AM", name: "Pickleball Clinic", sport: "pickleball", audience: "adult", level: "2.5", price: "$32", courts: "P1–P2" },
  { day: 6, start: "9:00 AM", end: "10:30 AM", name: "Adult Clinic", sport: "tennis", audience: "adult", level: "Rally required", price: "$36", courts: "T1–T4" },
  { day: 6, start: "9:00 AM", end: "10:30 AM", name: "Saturday Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 6, start: "10:30 AM", end: "12:00 PM", name: "Beginner Tennis", sport: "tennis", audience: "adult", level: "Beginner", price: "$34", courts: "T1–T2" },
  { day: 6, start: "10:30 AM", end: "11:30 AM", name: "Red Ball", sport: "tennis", audience: "junior", level: "Ages 5–7", price: "$32", courts: "T3–T4" },
  { day: 6, start: "11:30 AM", end: "12:30 PM", name: "Orange Ball", sport: "tennis", audience: "junior", level: "Ages 8–10", price: "$34", courts: "T3–T4" },
  { day: 6, start: "12:00 PM", end: "1:30 PM", name: "Adult 3.5 Skills", sport: "tennis", audience: "adult", level: "3.5", price: "$38", courts: "T1–T2" },
  { day: 6, start: "12:30 PM", end: "2:00 PM", name: "Green Dot", sport: "tennis", audience: "junior", level: "Ages 9–12", price: "$38", courts: "T3–T4" },
  { day: 6, start: "2:00 PM", end: "3:30 PM", name: "Yellow Ball", sport: "tennis", audience: "junior", level: "Ages 11–14", price: "$40", courts: "T3–T4" },
  { day: 6, start: "2:00 PM", end: "3:30 PM", name: "Family Pickleball Hour", sport: "pickleball", audience: "all", level: "All ages", price: "$16", courts: "P1–P4" },
  { day: 6, start: "3:30 PM", end: "5:00 PM", name: "High Performance Match Play", sport: "tennis", audience: "junior", level: "Tournament", price: "$42", courts: "T1–T2" },
  { day: 6, start: "3:30 PM", end: "5:00 PM", name: "Junior Pickleball", sport: "pickleball", audience: "junior", level: "Ages 8–14", price: "$30", courts: "P3–P4" },
  { day: 6, start: "5:00 PM", end: "7:00 PM", name: "Saturday Night Pickleball", sport: "pickleball", audience: "adult", level: "All levels", price: "$18", courts: "P1–P4" },

  { day: 0, start: "8:00 AM", end: "9:00 AM", name: "Cardio Tennis", sport: "tennis", audience: "adult", level: "3.0+", price: "$28", courts: "T1–T2" },
  { day: 0, start: "8:00 AM", end: "9:00 AM", name: "Pickleball Clinic", sport: "pickleball", audience: "adult", level: "2.5", price: "$32", courts: "P1–P2" },
  { day: 0, start: "9:00 AM", end: "10:30 AM", name: "Adult Clinic", sport: "tennis", audience: "adult", level: "Rally required", price: "$36", courts: "T1–T4" },
  { day: 0, start: "9:00 AM", end: "10:30 AM", name: "Sunday Pickleball Open", sport: "pickleball", audience: "all", level: "All levels", price: "$12", courts: "P1–P4" },
  { day: 0, start: "10:30 AM", end: "12:00 PM", name: "Beginner Tennis", sport: "tennis", audience: "adult", level: "Beginner", price: "$34", courts: "T3–T4" },
  { day: 0, start: "10:30 AM", end: "12:00 PM", name: "Junior Team Practice", sport: "tennis", audience: "junior", level: "Yellow / HP", price: "$36", courts: "T1–T2" },
  { day: 0, start: "12:30 PM", end: "2:00 PM", name: "Pickleball Round Robin", sport: "pickleball", audience: "adult", level: "3.0+", price: "$22", courts: "P1–P4" },
  { day: 0, start: "2:00 PM", end: "4:00 PM", name: "Sunday Afternoon Social", sport: "tennis", audience: "adult", level: "All levels", price: "$20", courts: "T1–T4" },
  { day: 0, start: "4:00 PM", end: "6:00 PM", name: "Sunday Pickleball Social", sport: "pickleball", audience: "adult", level: "All levels", price: "$18", courts: "P1–P4" },
  { day: 0, start: "6:00 PM", end: "8:00 PM", name: "Club Doubles Night", sport: "both", audience: "adult", level: "All levels", price: "$20", courts: "T1–T2 · P1–P2" },
];

export const SPRING_SCHEDULE: Session[] = SPRING_SESSIONS.map((session) => ({
  ...session,
  memberPrice: memberRate(session.price),
}));

export const JUNIOR_PATH = [
  { name: "Red Ball", ages: "5–7", copy: "Foam balls, smaller courts, and the first habits: ready position, rally, and fun." },
  { name: "Orange Ball", ages: "8–10", copy: "Fuller swings, scoring, and the move from games to real points." },
  { name: "Green Dot", ages: "9–12", copy: "Match play on a full court with a slower ball and clearer patterns." },
  { name: "Yellow Ball", ages: "11–14", copy: "Regulation tennis, serve patterns, and the jump into local match play." },
  { name: "High Performance", ages: "12–18", copy: "Tournament training for juniors who want more volume, video, and a competitive week." },
] as const;

export const EVENTS = [
  { date: "Apr 10", title: "Spring Opening Mixer", detail: "The first night of the indoor season" },
  { date: "Apr 24", title: "Junior Spring Kickoff", detail: "Pathway evaluations, then a parent evening" },
  { date: "May 15", title: "Friday Night Lights", detail: "Club doubles under the indoor lights" },
  { date: "May 29", title: "Memorial Day Pickleball Classic", detail: "A round robin that runs all afternoon" },
  { date: "Jun 8–13", title: "Club Championships", detail: "Men’s singles, women’s singles, doubles, and the junior championship" },
  { date: "Dec 18", title: "Holiday Tournament", detail: "Round-robin doubles. Anyone can play." },
] as const;

export const CHAMPIONSHIP_DRAWS = [
  { name: "Men’s singles", detail: "The men’s draw, from first round through the final." },
  { name: "Women’s singles", detail: "The women’s draw, played across championship week." },
  { name: "Doubles", detail: "One doubles draw. Partners enter together." },
  { name: "Junior club championship", detail: "Junior singles, drawn by age." },
] as const;

export const HOLIDAY_TOURNAMENT = {
  date: "December 18",
  time: "Saturday · 4:00–8:00 PM",
  memberPrice: "$36",
  guestPrice: "$45",
} as const;
