export const SITE = {
  name: "DiFazio Tennis",
  coach: "Derek DiFazio",
  title: "Director of Tennis",
  club: "Rhinebeck Tennis Club",
  address: "2 Salisbury Court",
  city: "Rhinebeck, NY 12572",
  phone: "631-901-5220",
  phoneHref: "tel:+16319015220",
  email: "difaziotennis@gmail.com",
  instagram: "@difaziotennis",
  instagramUrl: "https://www.instagram.com/difaziotennis",
  mapsUrl:
    "https://maps.google.com/?q=Rhinebeck+Tennis+Club+2+Salisbury+Court+Rhinebeck+NY+12572",
  lessonMinutes: 60,
  lessonRate: 160,
  cancelHours: 72,
} as const;

export const NAV = [
  { href: "/new", label: "Home" },
  { href: "/new/lessons", label: "Lessons" },
  { href: "/new/about", label: "About" },
  { href: "/new/visit", label: "Visit" },
  { href: "/new/book", label: "Book" },
] as const;
