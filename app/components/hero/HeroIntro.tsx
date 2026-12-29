"use client";

import { forwardRef } from "react";
import { trainingIntro, whyCourseData } from "../../constants/data";

const COURSE_LINKS = [
  { label: "Valpekurs", href: "/valpekurs" },
  { label: "Grunnkurs", href: "/grunnkurs" },
  { label: "Videregående kurs", href: "/videregaende-kurs" },
] as const;

type HeroIntroProps = {
  ctaText: string;
  /** Visually hidden; bra for SEO og skjermlesere */
  pageTitle: string;
  pageSubtitle: string;
};

const HeroIntro = forwardRef<HTMLHeadingElement, HeroIntroProps>(
  function HeroIntro({ ctaText, pageTitle, pageSubtitle }, ref) {
    return (
      <>
        <h1 className="sr-only">
          {pageTitle} – {pageSubtitle}
        </h1>

        <div className="max-w-xl mx-auto max-md:[@media(max-height:700px)]:mt-8 md:max-xl:max-w-xs md:max-xl:-translate-x-38">
          <div className="mb-4">
            <p className="text-[0.65rem] md:text-[0.8rem] tracking-[0.35em] uppercase text-on-inverse/90 font-semibold text-center">
              Trygghet &ndash; Struktur &ndash; Relasjon
            </p>
            <div className="mt-2 h-[2px] w-20 md:w-28 bg-primary mx-auto rounded-full" />
          </div>

          <h2
            ref={ref}
            className="text-base md:text-lg xl:text-2xl max-md:[@media(max-height:700px)]:text-sm text-on-inverse/90 font-medium mt-2 md:mt-4 italic text-center [text-shadow:1px_1px_4px_rgba(0,0,0,0.5)] mb-6 max-md:[@media(max-height:700px)]:mb-4"
          >
            &ldquo;{trainingIntro}&rdquo;
          </h2>
        </div>

        <div className="mt-10 max-md:[@media(max-height:700px)]:mt-1 md:mt-0">
          <div className="flex flex-col items-center gap-3">
            <a
              href="#contact"
              className="relative inline-flex items-center justify-center px-8 py-3 bg-transparent border border-primary/80 rounded-full text-base md:text-lg font-semibold text-on-inverse tracking-[0.14em] uppercase hover:bg-surface-dark hover:scale-105 transition-all duration-300 shadow-[0_0_18px_rgba(0,0,0,0.6)]"
            >
              {ctaText}
            </a>
          </div>

          <nav
            aria-label="Kurs"
            className="mt-6 max-md:[@media(max-height:700px)]:mt-4 flex flex-wrap items-center justify-center gap-2 md:gap-3"
          >
            {COURSE_LINKS.map((course) => (
              <a
                key={course.href}
                href={course.href}
                className="px-3.5 py-1.5 md:px-5 md:py-2 rounded-full bg-surface-dark/80 border border-primary-700/60 text-xs md:text-sm font-semibold text-on-inverse tracking-wide shadow-lg backdrop-blur-sm hover:bg-surface-dark hover:border-primary-600/70 transition-all"
              >
                {course.label}
              </a>
            ))}
          </nav>

          <div className="mt-2 md:mt-3 flex justify-center">
            <a
              href={whyCourseData.href}
              className="px-3.5 py-1.5 md:px-5 md:py-2 rounded-full bg-surface-dark/80 border border-primary-700/60 text-xs md:text-sm font-semibold text-on-inverse tracking-wide shadow-lg backdrop-blur-sm hover:bg-surface-dark hover:border-primary-600/70 transition-all"
            >
              {whyCourseData.title}
            </a>
          </div>
        </div>
      </>
    );
  },
);

export default HeroIntro;
