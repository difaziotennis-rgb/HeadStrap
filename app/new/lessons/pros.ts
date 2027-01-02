export type LessonPro = {
  id: "derek" | "nick";
  name: string;
  title: string;
  image: string;
  imageAlt: string;
  memberRate: string;
  guestRate: string;
  mode: "request" | "book";
  bio: string;
  longBio: string;
};

export const LESSON_PROS: LessonPro[] = [
  {
    id: "derek",
    name: "Derek DiFazio",
    title: "Director",
    image: "/derek-bio.png",
    imageAlt: "Derek DiFazio",
    memberRate: "$165",
    guestRate: "$175",
    mode: "request",
    bio: "An hour with the director, arranged personally.",
    longBio:
      "Derek played No. 1 singles and doubles at Clemson, reached a top-25 ITA doubles ranking, and competed on the ATP tour. He later rebuilt the Manhattanville tennis programs and now teaches players who want a clearer hour on court.",
  },
  {
    id: "nick",
    name: "Nick Schlapak",
    title: "Teaching professional",
    image: "/erc/nick-schlapak.jpg",
    imageAlt: "Nick Schlapak",
    memberRate: "$100",
    guestRate: "$110",
    mode: "book",
    bio: "Open hours on the board. Book the hour that fits.",
    longBio:
      "Nick played and captained Manhattanville tennis, then served as assistant director of tennis at Columbia, where he helped reopen the Milstein Family Tennis Center. He teaches adults and juniors, privately and in groups, with a full hour and a clear plan for the next one.",
  },
];

export const NICK_HOURS = [
  { day: "Monday", slots: ["10:30 AM", "11:30 AM", "12:30 PM", "1:30 PM"] },
  { day: "Tuesday", slots: ["10:30 AM", "11:30 AM", "12:30 PM", "1:30 PM"] },
  { day: "Wednesday", slots: ["10:30 AM", "11:30 AM", "12:30 PM", "1:30 PM"] },
  { day: "Thursday", slots: ["10:30 AM", "11:30 AM", "12:30 PM", "1:30 PM"] },
  { day: "Friday", slots: ["10:30 AM", "11:30 AM", "12:30 PM", "1:30 PM"] },
  { day: "Saturday", slots: ["12:00 PM", "5:30 PM"] },
  { day: "Sunday", slots: ["12:30 PM", "5:00 PM"] },
] as const;
