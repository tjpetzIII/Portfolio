const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/**
 * Characters a tile flips through before landing on `target`.
 * Deterministic so server and client render the same markup.
 */
export function flapSequence(target: string, index: number): string[] {
  const length = 4 + ((index * 3) % 5);
  const start = (target.charCodeAt(0) + index * 7) % ALPHABET.length;
  const sequence = Array.from({ length }, (_, i) => ALPHABET[(start + i * 5) % ALPHABET.length]);
  return [...sequence, target];
}

type FlapTextProps = {
  text: string;
  className?: string;
};

/**
 * Renders text as split-flap departure-board tiles. Each tile rolls through a
 * few characters on page load (CSS only, skipped for reduced motion). The tiles
 * are decorative; the real text is exposed to assistive tech separately.
 */
export default function FlapText({ text, className = "" }: FlapTextProps) {
  let tileIndex = 0;
  const words = text.toUpperCase().split(" ");

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.3em] gap-y-[0.12em] ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true" className="inline-flex gap-[0.06em]">
          {word.split("").map((char, c) => {
            const i = tileIndex++;
            const sequence = flapSequence(char, i);
            return (
              <span key={c} className="flap">
                <span
                  className="flap-strip"
                  style={
                    {
                      "--steps": sequence.length - 1,
                      "--delay": `${i * 55}ms`,
                    } as React.CSSProperties
                  }
                >
                  {sequence.map((s, k) => (
                    <span key={k}>{s}</span>
                  ))}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
