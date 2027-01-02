export type LessonSport = "tennis" | "pickleball";

export type LessonPro = {
  id: string;
  name: string;
  title: string;
  image?: string;
  imageAlt: string;
  sports: LessonSport[];
  memberRate?: string;
  guestRate?: string;
  mode: "request" | "book" | "inquire";
  bio: string;
  longBio: string;
};

export const LESSON_PROS: LessonPro[] = [
  {
    id: "derek",
    name: "Derek DiFazio",
    title: "Owner, Director of Junior Tennis",
    image: "/derek-bio.png",
    imageAlt: "Derek DiFazio",
    sports: ["tennis", "pickleball"],
    memberRate: "$165",
    guestRate: "$175",
    mode: "request",
    bio: "National doubles champion. No. 1 singles and doubles at Clemson University.",
    longBio:
      "A native New Yorker, Derek has more than fifteen years of coaching, from a first lesson to Division I and the professional game. He is a national doubles champion as both a junior and an adult, and was ranked as high as No. 1 in New York and the Eastern Section. At Clemson University he played No. 1 singles and doubles, reached a top-25 ITA ranking, and earned an ATP singles ranking while competing professionally.",
  },
  {
    id: "nick",
    name: "Nick Schlapak",
    title: "Director of Adult Tennis",
    image: "/erc/nick-schlapak.jpg",
    imageAlt: "Nick Schlapak",
    sports: ["tennis", "pickleball"],
    memberRate: "$120",
    guestRate: "$130",
    mode: "book",
    bio: "Lettered four years at Manhattanville College, and captained the team.",
    longBio:
      "Nick lettered four years at Manhattanville College and captained the team. As a junior he was named Skyline Conference Player of the Week. As a senior he won the deciding match in the Skyline championship, the point that sent the program to the NCAA Tournament for the first time. He later served as assistant director of tennis at Columbia University, where he helped reopen the Milstein Family Tennis Center.",
  },
  {
    id: "scott",
    name: "Scott Barker",
    title: "Tennis Professional",
    image: "/erc/pros/scott-barker.jpg",
    imageAlt: "Scott Barker",
    sports: ["tennis"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "Fifteen years of teaching, from a first junior clinic to adult play.",
    longBio:
      "Scott taught for fifteen years in Vermont, including at the Vermont Tennis Academy, before coming to Connecticut. He has coached on resort courts, on the road, and in school programs, with juniors just beginning and with adults in lessons, clinics, and camps. With younger players he works on technique, movement, strength, and the way a match is played. He also strings racquets for the club, and teaches on weekends.",
  },
  {
    id: "ryan",
    name: "Ryan Distler",
    title: "Tennis Professional",
    image: "/erc/pros/ryan-distler.jpg",
    imageAlt: "Ryan Distler",
    sports: ["tennis"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "University of Hartford tennis. Sunday clinics and private lessons.",
    longBio:
      "Ryan played tennis at the University of Hartford after coming up through the Chatham Athletic Center in New Jersey. He leads Sunday adult clinics and is available for private lessons. He also plays on the club’s 4.5 men’s team.",
  },
  {
    id: "karthik",
    name: "Karthik Murali",
    title: "Tennis Professional",
    image: "/erc/pros/karthik-murali.jpg",
    imageAlt: "Karthik Murali",
    sports: ["tennis"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "South Windsor High School and the University of Texas at Dallas.",
    longBio:
      "Born in Dallas, Karthik played tennis at South Windsor High School and at the University of Texas at Dallas. He leads weeknight adult clinics and weekend junior clinics, and plays on the club’s 4.5 men’s team.",
  },
  {
    id: "lexi",
    name: "Lexi Kubas",
    title: "Tennis Professional",
    image: "/erc/pros/lexi-kubas.jpg",
    imageAlt: "Lexi Kubas",
    sports: ["tennis"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "Ellington captain. CIAC Open finalist. Division I at Indiana University.",
    longBio:
      "An Ellington native, Lexi played high school tennis at Kingswood-Oxford and at Ellington High School, where she was captain and a finalist in the 2019 CIAC Girls Tennis Open. She went on to play Division I tennis at Indiana University. She teaches junior classes at the club, with a hard-hitting game and a clear, encouraging hour on court.",
  },
  {
    id: "wayne",
    name: "Wayne Harrell",
    title: "Tennis Professional",
    imageAlt: "Wayne Harrell",
    sports: ["tennis"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "High-performance junior coach. Former general manager at Grande Meadows.",
    longBio:
      "Wayne was general manager at Grande Meadows Tennis and Health Club, and is long known in this area as a high-performance junior coach. He lives in East Windsor. At the club he teaches high-performance juniors and directs USTA tournaments.",
  },
  {
    id: "alanna",
    name: "Alanna Grady",
    title: "Tennis Professional",
    image: "/erc/pros/alanna-grady.jpg",
    imageAlt: "Alanna Grady",
    sports: ["tennis"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "Belchertown girls coach. Springfield College tennis. Former USTA NJTL director.",
    longBio:
      "Alanna coaches girls tennis at Belchertown High School and teaches literature, writing, and journalism at Springfield College. She played college tennis at Springfield College, and previously directed educational and tennis programming for the USTA National Junior Tennis and Learning program Moving On Up in Springfield. She teaches junior and adult classes at the club.",
  },
  {
    id: "rahul",
    name: "Rahul Bala",
    title: "Tennis Professional",
    imageAlt: "Rahul Bala",
    sports: ["tennis"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "Springfield College tennis. Adult and junior clinics.",
    longBio:
      "An Ellington resident, Rahul played tennis at Springfield College. He has taught at Weston Racquet Club in Connecticut, and at Sound Shore and the Shenorock Shore Club in New York. He coaches adult and junior clinics at the club.",
  },
  {
    id: "justin",
    name: "Justin Frey",
    title: "Tennis Professional",
    imageAlt: "Justin Frey",
    sports: ["tennis"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "Clinics and private lessons, for juniors and adults.",
    longBio:
      "Justin teaches clinics at Ellington Racquet Club, from stroke and footwork to match play. He works with high school players and with adults, and keeps the hour clear, competitive, and easy to stay with.",
  },
  {
    id: "heather",
    name: "Heather Kim",
    title: "Pickleball Professional",
    imageAlt: "Heather Kim",
    sports: ["pickleball"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "Top-12 junior in the country. President of UConn Pickleball.",
    longBio:
      "Heather is one of Connecticut’s leading pickleball players, and was ranked in the top 12 juniors in the United States. She is president of the UConn Pickleball Club, competes as a Selkirk emerging pro, and serves as a DUPR collegiate ambassador. She has coached adults and juniors for more than three years, at every level of the game.",
  },
  {
    id: "uconn",
    name: "UConn Pickleball",
    title: "Pickleball Instructors",
    image: "/erc/pickleball.jpg",
    imageAlt: "Indoor pickleball courts at Ellington Racquet Club",
    sports: ["pickleball"],
    memberRate: "$90",
    guestRate: "$100",
    mode: "inquire",
    bio: "Club players who lead pickleball clinics at Ellington.",
    longBio:
      "UConn Club Pickleball uses Ellington Racquet Club as a home for matches. Their players also lead pickleball clinics at the club, for members and for players new to the game.",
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
