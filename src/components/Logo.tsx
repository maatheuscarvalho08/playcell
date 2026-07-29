type LogoProps = {
  className?: string;
  showTagline?: boolean;
};

export default function Logo({ className = "", showTagline = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/assets/playcell-logo.png"
        alt="Play Cell"
        className="h-9 w-9 object-contain"
      />
      <div className="flex flex-col leading-none">
        <span className="font-bold text-[15px] tracking-[0.04em] text-paper">
          PLAY CELL
        </span>
        {showTagline && (
          <span className="text-[8.5px] tracking-[0.14em] text-paper/50 mt-0.5">
            SUA LOJA DE IPHONE
          </span>
        )}
      </div>
    </div>
  );
}
