export function PageIntro({
  kicker,
  title,
  copy,
}: {
  kicker: string;
  title: string;
  copy?: string;
}) {
  return (
    <header className="max-w-3xl">
      <p className="text-[11px] uppercase tracking-[0.28em] text-[#6d7a70]">{kicker}</p>
      <h1 className="mt-3 font-[family-name:var(--font-erc-display)] text-[36px] leading-[0.95] tracking-tight text-[#14211b] sm:text-[60px]">
        {title}
      </h1>
      {copy ? <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#4d5a52]">{copy}</p> : null}
    </header>
  );
}
