import { MouseEvent, useRef, useState } from 'react';
import { ArrowDownRight, Instagram } from 'lucide-react';
import { HERO_IMAGE } from '../data/portfolioData';
import { SITE_CONFIG } from '../config/siteConfig';
import StageBlueprintGraphic from './StageBlueprintGraphic';
import { BlurTextReveal, MagneticButton } from './MotionPrimitives';

interface HeroProps {
  onStartBrief: () => void;
}

export default function Hero({ onStartBrief }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const handleFrameMove = (e: MouseEvent<HTMLDivElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
    frameRef.current.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handleFrameLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden pt-10 sm:pt-16 lg:pt-20 pb-12 sm:pb-16"
    >
      {/* Subtle ambient stage beam wash */}
      <div
        aria-hidden="true"
        className="hero-ambient-beam pointer-events-none absolute -top-36 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,168,83,0.16)_0%,rgba(212,168,83,0.04)_44%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Balanced 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-1">
            <div>
              <p className="shimmer-kicker text-xs sm:text-sm font-medium tracking-wide">
                Concerts · Festivals · Corporate · Celebrations
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.45rem,4.5vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F2ED]">
                <BlurTextReveal text="Events built to bring people together." />
              </h1>

              <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-[#A19E97]">
                {SITE_CONFIG.businessName} conceptualises, plans, promotes and executes live
                experiences across {SITE_CONFIG.citiesLine}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <MagneticButton
                type="button"
                onClick={onStartBrief}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#D4A853] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E2BC6F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
              >
                Book a Consultation
              </MagneticButton>

              <a
                href="#work"
                className="group inline-flex min-h-[48px] items-center gap-1.5 text-sm font-medium text-[#F4F2ED] hover:text-[#D4A853] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A853]"
              >
                <span>About Our Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Media Column with gentle pointer tilt */}
          <div className="lg:col-span-7 flex">
            <div
              ref={frameRef}
              onMouseMove={handleFrameMove}
              onMouseLeave={handleFrameLeave}
              className="group relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#111114] aspect-[16/10] lg:aspect-auto lg:min-h-[440px] transition-transform duration-300 ease-out will-change-transform"
            >
              {imageError ? (
                <StageBlueprintGraphic title={SITE_CONFIG.businessName} />
              ) : (
                <img
                  src={HERO_IMAGE}
                  alt="Indoor concert stage rigged with overhead truss lighting in warm amber and obsidian tones"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              )}

              {/* Measured scrim for WCAG AA contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <p className="text-xs text-[#E2BC6F]">{SITE_CONFIG.citiesLine}</p>
                  <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#F4F2ED]">
                    {SITE_CONFIG.businessName}
                  </p>
                </div>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start sm:self-auto rounded-md border border-white/25 bg-[#09090B]/75 px-4 py-2.5 text-sm font-medium text-[#F4F2ED] backdrop-blur-md hover:border-[#D4A853] hover:bg-[#D4A853] hover:text-[#09090B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="marquee-wrapper mt-14 sm:mt-18 overflow-hidden border-y border-white/[0.08] py-5"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-8 pr-8 font-serif italic text-xl sm:text-2xl text-[#A19E97]/80"
            >
              <span>Live Concerts</span>
              <span className="text-[#D4A853]">·</span>
              <span>Music Festivals</span>
              <span className="text-[#D4A853]">·</span>
              <span>College Fests</span>
              <span className="text-[#D4A853]">·</span>
              <span>Corporate Events</span>
              <span className="text-[#D4A853]">·</span>
              <span>Brand Activations</span>
              <span className="text-[#D4A853]">·</span>
              <span>Weddings</span>
              <span className="text-[#D4A853]">·</span>
              <span>Private Celebrations</span>
              <span className="text-[#D4A853]">·</span>
              <span>Themed Gatherings</span>
              <span className="text-[#D4A853]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
