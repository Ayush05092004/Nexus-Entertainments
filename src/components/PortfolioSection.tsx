import { ArrowUpRight, Instagram } from 'lucide-react';
import { ABOUT_PARAGRAPHS, CORE_SERVICES, EVENT_FORMATS } from '../data/portfolioData';
import { SITE_CONFIG } from '../config/siteConfig';
import NexusLogo from './NexusLogo';
import { MagneticButton, ScrollReveal, SpotlightCard } from './MotionPrimitives';

interface PortfolioSectionProps {
  onStartBrief: () => void;
}

export default function PortfolioSection({ onStartBrief }: PortfolioSectionProps) {
  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-medium text-[#D4A853]">Our Work</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F2ED]">
                Bringing brands, artists and audiences together.
              </h2>
            </div>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[40px] items-center gap-2 self-start lg:self-auto text-sm font-medium text-[#A19E97] hover:text-[#F4F2ED] transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="h-4 w-4 text-[#D4A853]" />
              <span>Follow {SITE_CONFIG.instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <SpotlightCard className="mt-10 rounded-xl border border-white/10 bg-[#111114]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Crest Showcase */}
              <div className="lg:col-span-5 relative flex flex-col items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0A0A0D] px-8 py-12 sm:py-16">
                {/* Ambient warm spotlight behind crest */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(212,168,83,0.18)_0%,rgba(212,168,83,0.04)_42%,transparent_72%)]"
                />
                {/* Delicate concentric architectural frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-64 w-64 sm:h-72 sm:w-72 lg:h-80 lg:w-80 rounded-full border border-white/[0.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-80 w-80 sm:h-96 sm:w-96 rounded-full border border-[#D4A853]/[0.08]"
                />

                <div className="relative z-10 flex flex-col items-center">
                  <NexusLogo size="lg" tone="gold" />
                  <p className="mt-5 font-display text-lg font-semibold tracking-tight text-[#F4F2ED]">
                    {SITE_CONFIG.businessName}
                  </p>
                  <p className="mt-1 text-xs text-[#A19E97]">{SITE_CONFIG.citiesLine}</p>
                </div>
              </div>

              {/* Right Editorial Copy & Scope */}
              <div className="lg:col-span-7 flex flex-col justify-center gap-8 p-7 sm:p-10 lg:p-12">
                <div className="space-y-4">
                  {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`leading-relaxed ${
                        idx === 0
                          ? 'font-serif text-xl sm:text-2xl text-[#F4F2ED] leading-snug'
                          : 'text-sm sm:text-[15px] text-[#B8B4AC]'
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Unboxed Event Formats */}
                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs font-medium text-[#D4A853]">Event Formats</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E2DFD8]">
                    {EVENT_FORMATS.map((format, idx) => (
                      <span key={format}>
                        <span>{format}</span>
                        {idx < EVENT_FORMATS.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-[#D4A853]/70">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>

                {/* Clean 2-column hairline Service List */}
                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs font-medium text-[#D4A853]">What We Handle</p>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#D8D5CD]">
                    {CORE_SERVICES.map((service) => (
                      <li key={service} className="py-1 border-b border-white/[0.06]">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <MagneticButton
                    type="button"
                    onClick={onStartBrief}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#D4A853] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#E2BC6F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
                  >
                    Plan an Event With Us
                  </MagneticButton>

                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-[#F4F2ED] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>{SITE_CONFIG.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
