const words = ["Drop 01 no ar", "Cor sem medo", "Feito pra rua", "Skate, som e rolê"];

export function Marquee({ className }: { className?: string }) {
  const row = [...words, ...words];
  return (
    <div className={`overflow-hidden border-y-2 border-ink ${className ?? "bg-sun"}`} aria-hidden="true">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {row.map((word, index) => (
              <span key={index} className="flex items-center gap-6 px-6 py-3 font-display text-xl uppercase">
                {word}
                <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
