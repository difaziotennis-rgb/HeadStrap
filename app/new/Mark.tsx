export function Mark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 88" className={className} aria-hidden="true">
      <circle cx="44" cy="44" r="42" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="44" cy="44" r="36.5" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <path d="M18 44h52" stroke="currentColor" strokeWidth="0.7" />
      <text
        x="44"
        y="30"
        textAnchor="middle"
        fill="currentColor"
        fontSize="7.2"
        letterSpacing="1.8"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        ELLINGTON
      </text>
      <text
        x="44"
        y="50"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
        fontFamily="ui-serif, Georgia, serif"
      >
        ERC
      </text>
      <text
        x="44"
        y="64"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6.4"
        letterSpacing="1.6"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        EST. 2024
      </text>
    </svg>
  );
}
