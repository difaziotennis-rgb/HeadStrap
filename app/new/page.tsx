import Image from "next/image";
import Link from "next/link";

export default function ClubHomePage() {
  return (
    <main>
      <section className="border-b border-[#d9d1c1]">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex min-w-0 flex-col justify-end px-4 py-14 sm:px-6 sm:py-20">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6d7a70]">Ellington, Connecticut</p>
            <h1 className="mt-5 max-w-xl font-[family-name:var(--font-erc-display)] text-[40px] leading-[0.94] tracking-tight sm:text-[76px]">
              The lights stay on.
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#4d5a52] sm:text-[18px]">
              Four tennis courts and four pickleball courts on Lower Butcher Road. Open daily, 7:30 AM to 10:00 PM.
            </p>
            <p className="mt-3 max-w-md text-[16px] leading-relaxed text-[#4d5a52] sm:text-[18px]">
              A first visit is complimentary.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/new/intro"
                className="border border-[#14211b] bg-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#f4f0e6]"
              >
                A first visit
              </Link>
              <Link
                href="/new/schedule"
                className="border border-[#14211b] px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-[#14211b]"
              >
                The week
              </Link>
            </div>
          </div>
          <div className="relative min-h-[280px] min-w-0 lg:min-h-[640px]">
            <Image
              src="/erc/tennis-wide.jpg"
              alt="Indoor tennis courts at Ellington Racquet Club"
              fill
              priority
              className="object-cover object-[center_70%]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
