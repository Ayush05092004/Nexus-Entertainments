import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ScrollProgressBar } from './MotionPrimitives';
import NexusLogo from './NexusLogo';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleMobileAction = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#09090B]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-[#09090B]/80 backdrop-blur-sm border-b border-white/[0.06]'
      }`}
    >
      <div className="relative mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Brand Crest + Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-semibold tracking-tight text-[#F4F2ED] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A853]"
        >
          <NexusLogo size="sm" tone="gold" />
          <span>{SITE_CONFIG.businessName}</span>
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A19E97]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[#A19E97] hover:text-[#F4F2ED] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A853]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D4A853] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + menu button (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden md:inline-flex items-center justify-center rounded-md bg-[#D4A853] px-4 py-2 text-sm font-semibold text-[#09090B] hover:bg-[#E2BC6F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
          >
            Book a Consultation
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md border border-white/15 text-[#F4F2ED] hover:bg-white/5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <ScrollProgressBar />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D0D10] px-5 pb-6 pt-4">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/[0.08]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#F4F2ED] hover:text-[#D4A853] transition-colors"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleMobileAction}
            className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#D4A853] px-5 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E2BC6F] transition-colors cursor-pointer"
          >
            Book a Consultation
          </button>
        </div>
      )}
    </header>
  );
}
