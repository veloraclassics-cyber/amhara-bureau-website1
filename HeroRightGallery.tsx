import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HighlightSlide {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

const HERO_SLIDES: readonly HighlightSlide[] = [
  {
    src: '/assets/aistudio/images_d1d570b2.jpeg',
    alt: 'Innovation and Technology of Amhara Bureau representatives alongside the AIT shield banner at an Ethiopian Government exhibition',
    title: 'Regional & National Showcase',
    subtitle: 'AIT Bureau delegation presenting digital transformation programs',
  },
  {
    src: '/assets/aistudio/__7_a2084a53.jpg',
    alt: 'Innovation and Technology of Amhara Bureau speaker addressing an audience on digital knowledge and empowerment',
    title: 'Digital Knowledge & Capacity',
    subtitle: 'Equipping citizens and institutions with applied digital skills',
  },
] as const;

export function HeroRightGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = ((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slides = track.querySelectorAll<HTMLElement>('[data-hero-slide]');
    const target = slides[bounded];
    if (!target) return;

    track.scrollTo({
      left: target.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndex(bounded);
  }, []);

  const handleScrollRight = useCallback(() => {
    scrollToSlide(activeIndex + 1);
  }, [activeIndex, scrollToSlide]);

  const handleScrollLeft = useCallback(() => {
    scrollToSlide(activeIndex - 1);
  }, [activeIndex, scrollToSlide]);

  // Sync active index on manual horizontal scroll / swipe
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const slides = Array.from(track.querySelectorAll<HTMLElement>('[data-hero-slide]'));
      if (!slides.length) return;
      const scrollLeft = track.scrollLeft;
      let closestIdx = 0;
      let minDist = Infinity;

      slides.forEach((slide, idx) => {
        const dist = Math.abs(slide.offsetLeft - scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  // Gentle automatic scroll-to-the-right unless paused or reduced-motion is active
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      scrollToSlide(activeIndex + 1);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, scrollToSlide]);

  return (
    <div
      className="reveal-on-scroll flex flex-col gap-3 min-w-0 w-full"
      style={{ transitionDelay: '180ms' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Controls & Editorial Index */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-xs font-medium text-[#38A3E8] truncate">
            Bureau Highlights
          </span>
          <span aria-hidden="true" className="text-slate-500 text-xs">
            ·
          </span>
          <span className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
            0{activeIndex + 1} / 0{HERO_SLIDES.length}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleScrollLeft}
            aria-label="Scroll highlights left"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[#0072BC]/50 text-white hover:bg-[#0072BC] hover:border-[#0072BC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleScrollRight}
            aria-label="Scroll highlights right"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[#0072BC] text-white hover:bg-[#005A9C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll-to-the-Right Strip */}
      <div
        ref={trackRef}
        role="region"
        aria-label="Amhara Bureau photo highlights"
        className="relative flex gap-3.5 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar touch-pan-x pb-1"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <figure
            key={slide.src}
            data-hero-slide
            onClick={() => scrollToSlide(idx)}
            className={`relative w-[84%] sm:w-[82%] shrink-0 snap-start rounded-xl overflow-hidden border transition-colors duration-150 cursor-pointer bg-slate-950 ${
              activeIndex === idx
                ? 'border-[#38A3E8]'
                : 'border-[#0072BC]/45 hover:border-[#38A3E8]/70'
            }`}
          >
            <div className="relative h-[220px] sm:h-[260px] lg:h-[290px] w-full overflow-hidden bg-slate-950">
              <img
                src={slide.src}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_20%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex flex-col gap-0.5">
                <span className="font-display text-sm sm:text-base font-semibold text-white leading-snug">
                  {slide.title}
                </span>
                <span className="text-xs text-slate-200 leading-snug">
                  {slide.subtitle}
                </span>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}
