import { ArrowUp, Instagram, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import NexusLogo from './NexusLogo';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090B] py-12">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#F4F2ED]"
            >
              <NexusLogo size="sm" tone="gold" />
              <span>{SITE_CONFIG.businessName}</span>
            </a>
            <p className="mt-2 max-w-[46ch] text-sm text-[#A19E97]">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#A19E97]"
          >
            <a href="#work" className="hover:text-[#F4F2ED] transition-colors whitespace-nowrap">
              Work
            </a>
            <a
              href="#capabilities"
              className="hover:text-[#F4F2ED] transition-colors whitespace-nowrap"
            >
              Capabilities
            </a>
            <a
              href="#process"
              className="hover:text-[#F4F2ED] transition-colors whitespace-nowrap"
            >
              Process
            </a>
            <a
              href="#contact"
              className="hover:text-[#F4F2ED] transition-colors whitespace-nowrap"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#A19E97]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.businessName} · {SITE_CONFIG.citiesLine}
            </span>
            <a
              href={SITE_CONFIG.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#D4A853] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.recipientEmail}</span>
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#D4A853] transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D4A853] transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.instagramHandle}</span>
            </a>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 self-start lg:self-auto text-[#A19E97] hover:text-[#D4A853] transition-colors whitespace-nowrap"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
