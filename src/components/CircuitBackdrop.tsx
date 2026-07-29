export default function CircuitBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="absolute -top-24 -right-24 w-[32rem] h-[32rem] rounded-full blur-3xl animate-glow-pulse motion-reduce:animate-none"
        style={{ background: "radial-gradient(circle, oklch(0.6 0.19 258 / 0.22), transparent 70%)" }}
      />
      <div
        className="absolute -bottom-32 -left-20 w-[28rem] h-[28rem] rounded-full blur-3xl animate-glow-pulse motion-reduce:animate-none"
        style={{ background: "radial-gradient(circle, oklch(0.68 0.14 75 / 0.16), transparent 70%)", animationDelay: "1.5s" }}
      />
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07]"
        viewBox="0 0 800 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M0 80 H180 V220 H360 V80 H560" stroke="oklch(0.6 0.19 258)" strokeWidth="1" />
        <path d="M800 500 H620 V340 H420 V500 H240" stroke="oklch(0.68 0.14 75)" strokeWidth="1" />
        <path d="M100 600 V420 H280 V300" stroke="oklch(0.6 0.19 258)" strokeWidth="1" />
        <path d="M700 0 V150 H540 V260" stroke="oklch(0.68 0.14 75)" strokeWidth="1" />
        <circle cx="180" cy="220" r="4" fill="oklch(0.6 0.19 258)" />
        <circle cx="360" cy="80" r="4" fill="oklch(0.68 0.14 75)" />
        <circle cx="620" cy="340" r="4" fill="oklch(0.6 0.19 258)" />
        <circle cx="280" cy="300" r="4" fill="oklch(0.68 0.14 75)" />
        <circle cx="540" cy="260" r="4" fill="oklch(0.6 0.19 258)" />
      </svg>
    </div>
  );
}
