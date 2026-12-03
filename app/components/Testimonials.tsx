"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Section, Container, SectionTitle } from "./ui";
import TestimonialSlide from "./TestimonialSlide";
import "swiper/css";
import "swiper/css/pagination";

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  /** Author avatar */
  image?: string;
  /** Photos from the review (carousel on mobile, grid on desktop) */
  photos?: string[];
}

interface TestimonialsProps {
  title?: string;
  testimonials?: Testimonial[];
  id?: string;
  /** Google Business/Maps URL where users can see all reviews */
  googleMapsReviewUrl?: string;
}

export default function Testimonials({
  title = "Hva sier kunder?",
  testimonials = [],
  id = "testimonials",
  googleMapsReviewUrl,
}: TestimonialsProps) {
  const swiperRef = useRef<SwiperType | undefined>(undefined);
  const sliderShellRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 640px)");
    const onChange = () => setIsMobile(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Mobile cards have varying heights, so autoplay would shift the page
  // while someone reads. isMobile is set after mount, so stop/start the
  // already-running autoplay rather than relying on the initial prop.
  useEffect(() => {
    const autoplay = swiperRef.current?.autoplay;
    if (!autoplay) return;
    if (isMobile) autoplay.stop();
    else autoplay.start();
  }, [isMobile]);

  // Expanding a review changes its height; also stop autoplay so the
  // slide doesn't move away while someone reads the full text.
  const handleToggleExpand = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    swiper.autoplay?.stop();
    requestAnimationFrame(() => swiper.updateAutoHeight(250));
  }, []);

  const isAtStart = activeIndex === 0;
  const isAtEnd = activeIndex === testimonials.length - 1;

  return (
    <Section
      id={id}
      className="relative py-14 md:py-16 px-4 overflow-hidden bg-surface-secondary"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, var(--primary) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, var(--primary) 0%, transparent 45%)`,
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-neutral-200/60 to-transparent" />

      <Container size="5xl" className="relative">
        <SectionTitle eyebrow="Anmeldelser" divider className="mb-8">
          {title}
        </SectionTitle>

        {testimonials.length === 0 ? (
          <p className="text-muted text-center py-8">
            Ingen anmeldelser å vise ennå.
          </p>
        ) : (
          <div
            ref={sliderShellRef}
            className="relative overflow-x-hidden md:overflow-visible w-full"
          >
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="custom-swiper-button custom-swiper-button-prev testimonials-nav-desktop"
              aria-label="Forrige anmeldelse"
              disabled={isAtStart}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <Swiper
              modules={[Pagination, Autoplay]}
              direction="horizontal"
              autoHeight
              slidesPerView={1}
              spaceBetween={16}
              grabCursor
              pagination={{ clickable: true }}
              autoplay={{
                delay: 7000,
                disableOnInteraction: false,
              }}
              onBeforeInit={(swiper) => {
                swiperRef.current = swiper;
                setActiveIndex(swiper.activeIndex);
              }}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.activeIndex);
              }}
              className={
                isMobile
                  ? "testimonials-swiper-compact testimonials-swiper-mobile testimonials-swiper-single"
                  : "testimonials-swiper-compact testimonials-swiper-single"
              }
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={testimonial.id}>
                  <TestimonialSlide
                    testimonial={testimonial}
                    index={index}
                    onToggleExpand={handleToggleExpand}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="custom-swiper-button custom-swiper-button-next testimonials-nav-desktop"
              aria-label="Neste anmeldelse"
              disabled={isAtEnd}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            <div className="testimonials-mobile-controls">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="testimonials-mobile-nav-btn"
                aria-label="Forrige anmeldelse"
                disabled={isAtStart}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="testimonials-mobile-nav-btn"
                aria-label="Neste anmeldelse"
                disabled={isAtEnd}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}

        {googleMapsReviewUrl ? (
          <div className="mt-8 flex justify-center">
            <a
              href={googleMapsReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm md:text-base font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary-hover hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
            >
              Se alle anmeldelser på Google
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5h5m0 0v5m0-5L10 14"
                />
              </svg>
            </a>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
