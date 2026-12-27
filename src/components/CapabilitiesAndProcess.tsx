import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { CAPABILITIES, PROCESS_STEPS } from '../data/portfolioData';
import { SITE_CONFIG } from '../config/siteConfig';
import { ScrollReveal, SpotlightCard } from './MotionPrimitives';

export default function CapabilitiesAndProcess() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Core Capabilities */}
      <section id="capabilities" className="border-t border-white/10 bg-[#0D0D10] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <ScrollReveal className="lg:col-span-4">
              <p className="text-xs sm:text-sm font-medium text-[#D4A853]">Capabilities</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F2ED]">
                End-to-end support from concept to execution.
              </h2>
              <p className="mt-4 max-w-[38ch] text-sm sm:text-base leading-relaxed text-[#A19E97]">
                From artist coordination and sponsorships to ticketing and on-ground production
                across {SITE_CONFIG.citiesLine}.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80} className="lg:col-span-8">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {CAPABILITIES.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div key={item.number} className="py-1">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-6 py-5 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                          <span className="font-display text-sm font-semibold text-[#D4A853] tabular-nums shrink-0">
                            {item.number}
                          </span>
                          <div>
                            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F4F2ED] group-hover:text-[#E2BC6F] transition-colors">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#A19E97] max-w-[60ch]">
                              {item.summary}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-[#F4F2ED] group-hover:border-[#D4A853] group-hover:text-[#D4A853] transition-colors"
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-6 sm:pl-11">
                          <SpotlightCard className="rounded-lg bg-[#131317] p-5 border border-white/[0.08]">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                              <div className="md:col-span-8">
                                <p className="text-xs font-medium text-[#D4A853]">
                                  Core Deliverables
                                </p>
                                <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#D8D5CD]">
                                  {item.deliverables.map((deliverable) => (
                                    <li key={deliverable} className="leading-snug">
                                      {deliverable}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="md:col-span-4 flex flex-col justify-center gap-1 md:border-l md:border-white/10 md:pl-6 text-sm">
                                <p className="text-xs text-[#A19E97]">Ideal For</p>
                                <p className="font-medium text-[#F4F2ED]">{item.typicalScope}</p>
                              </div>
                            </div>
                          </SpotlightCard>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Process Workflow */}
      <section id="process" className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <ScrollReveal className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#D4A853]">How We Work</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F2ED]">
              From concept to memorable show days.
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 70}>
                <SpotlightCard className="h-full rounded-xl border border-white/10 bg-[#111114] p-6 transition-colors duration-200 hover:border-[#D4A853]/40">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-2xl font-semibold text-[#D4A853] tabular-nums">
                      {step.number}
                    </span>
                    <span className="text-xs text-[#A19E97]">{step.duration}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#F4F2ED]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A19E97]">
                    {step.description}
                  </p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
