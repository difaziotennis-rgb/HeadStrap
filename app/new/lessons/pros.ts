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
    title: "Director of Junior Tennis",
    image: "/derek-bio.png",
    imageAlt: "Derek DiFazio",
    memberRate: "$165",
    guestRate: "$175",
    mode: "request",
    bio: "National doubles champion. No. 1 singles and doubles at Clemson.",
    longBio:
      "A native New Yorker, Derek has more than fifteen years of coaching, from a first lesson to Division I and the professional game. He is a national doubles champion as both a junior and an adult, and was ranked as high as No. 1 in New York and the Eastern Section. At Clemson he played No. 1 singles and doubles, reached a top-25 ITA ranking, and earned an ATP singles ranking while competing professionally.",
  },
  {
    id: "nick",
    name: "Nick Schlapak",
    title: "Director of Adult Tennis",
    image: "/erc/nick-schlapak.jpg",
    imageAlt: "Nick Schlapak",
    memberRate: "$100",
    guestRate: "$110",
    mode: "book",
    bio: "Lettered four years at Manhattanville, and captained the team.",
    longBio:
      "Nick lettered four years at Manhattanville and captained the team. As a junior he was named Skyline Conference Player of the Week. As a senior he won the deciding match in the Skyline championship, the point that sent the program to the NCAA Tournament for the first time. He later served as assistant director of tennis at Columbia, where he helped reopen the Milstein Family Tennis Center.",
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
