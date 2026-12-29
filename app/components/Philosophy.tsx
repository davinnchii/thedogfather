import { philosophyData } from "../constants/data";

interface PhilosophyProps {
  /** `band`: eget felt på forsiden. `light`/`dark`: sitat inne i en beskrivelse. */
  variant?: "band" | "light" | "dark";
  className?: string;
}

/** Treningsfilosofien til The DogFather. Samme tekst på forsiden, kurssidene og privat hundetrening. */
export default function Philosophy({
  variant = "light",
  className = "",
}: PhilosophyProps) {
  if (variant === "band") {
    return (
      <section
        aria-label="Treningsfilosofi"
        className={`bg-dark px-4 py-12 md:py-16 text-center ${className}`.trim()}
      >
        <blockquote className="mx-auto max-w-4xl">
          <p className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug text-white">
            {philosophyData.lines.map((line) => (
              <span key={line} className="block text-balance">
                {line}
              </span>
            ))}
          </p>
          <p className="mt-6 text-sm md:text-lg font-bold uppercase tracking-widest text-highlight">
            {philosophyData.tagline}
          </p>
        </blockquote>
      </section>
    );
  }

  const isDark = variant === "dark";
  return (
    <blockquote
      className={`border-l-4 border-primary pl-4 md:pl-5 ${className}`.trim()}
    >
      <p
        className={`text-lg md:text-xl font-semibold italic leading-relaxed ${isDark ? "text-white" : "text-on-surface"}`}
      >
        {philosophyData.lines.join(" ")}
      </p>
      <p
        className={`mt-2 text-base md:text-lg font-medium tracking-wide ${isDark ? "text-highlight" : "text-primary"}`}
      >
        {philosophyData.tagline}
      </p>
    </blockquote>
  );
}
