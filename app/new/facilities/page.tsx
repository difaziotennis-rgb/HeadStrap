import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CLUB } from "../club";

export const metadata: Metadata = { title: "Facilities" };

const SPACES = [
  { image: "/erc/tennis.jpg", title: "Tennis courts", copy: "Four full indoor courts with dedicated space, lighting, and room behind the baseline." },
  { image: "/erc/pickleball.jpg", title: "Pickleball courts", copy: "Four dedicated indoor pickleball courts, separate from tennis." },
  { image: "/erc/lobby.jpg", title: "Lobby", copy: "Check in, meet a guest, and look straight onto the tennis courts." },
  { image: "/erc/lounge.jpg", title: "Courtside lounge", copy: "Seating, kitchen, snack bar, and a place to wait between sessions." },
  { image: "/erc/gallery.jpg", title: "Viewing gallery", copy: "Windows onto the courts, live screens of the play, and room for parents during junior clinics." },
  { image: "/erc/desk.jpg", title: "Front desk", copy: "Memberships, guest check-in, stringing, and a racquet or paddle to borrow." },
];

export default function FacilitiesPage() {
  return (
    <main>
      <section className="relative min-h-[40vh] overflow-hidden bg-[#14211b]">
        <Image src="/erc/exterior.jpg" alt="Ellington Racquet Club building" fill priority className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14211b] to-transparent" />
        <div className="relative mx-auto flex min-h-[40vh] max-w-6xl flex-col justify-end px-4 pb-12 sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#d8c7a2]">{CLUB.size}</p>
          <h1 className="mt-2 font-[family-name:var(--font-erc-display)] text-[44px] text-white sm:text-[64px]">The building</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">
          Tennis on one side. Pickleball on the other. A lobby that looks onto the courts, a lounge for the hour after,
          and a gallery where parents wait through junior clinic.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SPACES.map((space) => (
            <article key={space.title} className="overflow-hidden border border-[#d9d1c1] bg-[#f7f3ea]">
              <div className="relative aspect-[16/10]">
                <Image src={space.image} alt={space.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <h2 className="font-[family-name:var(--font-erc-display)] text-[26px]">{space.title}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4d5a52]">{space.copy}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-px bg-[#d9d1c1] md:grid-cols-3">
          <div className="bg-[#f7f3ea] p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">The desk</p>
            <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[26px]">Stringing</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">
              $50 plus the cost of string. Leave the racquet, and collect it when it is ready.
            </p>
          </div>
          <div className="bg-[#f7f3ea] p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">The desk</p>
            <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[26px]">A racquet or paddle</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">
              Demo racquets stay at the desk. Borrowing a racquet or paddle is $5.
            </p>
          </div>
          <div className="bg-[#f7f3ea] p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d7a70]">The building</p>
            <h2 className="mt-2 font-[family-name:var(--font-erc-display)] text-[26px]">Private hire</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#4d5a52]">
              One court, two courts, four courts, or the whole club, for a birthday or a company night.
            </p>
            <Link href="/new/hire" className="mt-4 inline-flex text-[13px] uppercase tracking-[0.14em] hover:underline">
              Ask about an evening
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
