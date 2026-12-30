import type { Metadata } from "next";
import { NewNav } from "./NewNav";
import { SITE } from "./site";

export const metadata: Metadata = {
  title: {
    default: "DiFazio Tennis · Private lessons in Rhinebeck",
    template: "%s · DiFazio Tennis",
  },
  description:
    "Private tennis lessons with Derek DiFazio at Rhinebeck Tennis Club. Year-round coaching for juniors and adults in the Hudson Valley.",
  openGraph: {
    title: "DiFazio Tennis · Rhinebeck",
    description: "Private tennis lessons with Derek DiFazio at Rhinebeck Tennis Club.",
    type: "website",
    locale: "en_US",
  },
};

export default function NewSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#1a1a1a]">
      <NewNav />
      <div className="pb-20 md:pb-0">{children}</div>
      <footer className="border-t border-[#e8e5df] bg-[#faf9f7]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#b0a99f]">{SITE.name}</p>
            <p className="mt-2 text-[15px] font-medium">{SITE.coach}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#6b665e]">
              {SITE.title} at {SITE.club}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#b0a99f]">Visit</p>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-[13px] leading-relaxed text-[#6b665e] hover:text-[#1a1a1a]"
            >
              {SITE.address}
              <br />
              {SITE.city}
            </a>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#b0a99f]">Contact</p>
            <a href={SITE.phoneHref} className="mt-2 block text-[13px] text-[#6b665e] hover:text-[#1a1a1a]">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="mt-1 block text-[13px] text-[#6b665e] hover:text-[#1a1a1a]">
              {SITE.email}
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-[13px] text-[#6b665e] hover:text-[#1a1a1a]"
            >
              {SITE.instagram}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
