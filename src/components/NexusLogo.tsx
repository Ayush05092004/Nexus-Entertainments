import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface NexusLogoProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'silver' | 'gold';
  className?: string;
}

/**
 * Renders the uploaded Nexus Entertainments dragon-shield crest seamlessly on
 * dark obsidian surfaces. The source JPEG has light silver line art on pure
 * white (min luminance ~0.66), so pre-inversion brightness + contrast mapping
 * lifts the background to pure black for clean screen blending.
 */
export default function NexusLogo({
  size = 'sm',
  tone = 'silver',
  className = '',
}: NexusLogoProps) {
  const [failed, setFailed] = useState(false);

  const sizeClass =
    size === 'lg'
      ? 'h-56 w-56 sm:h-64 sm:w-64 lg:h-72 lg:w-72'
      : size === 'md'
        ? 'h-12 w-12'
        : 'h-9 w-9';

  const filterClass =
    tone === 'gold'
      ? '[filter:brightness(0.60)_contrast(4.6)_invert(1)_brightness(1.22)_sepia(0.55)_saturate(1.9)_hue-rotate(-8deg)]'
      : '[filter:brightness(0.60)_contrast(4.6)_invert(1)_brightness(1.22)]';

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex ${sizeClass} items-center justify-center rounded-full border border-[#D4A853]/40 bg-[#111114] font-display font-semibold text-[#D4A853] ${className}`}
      >
        N
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${sizeClass} ${className}`}
    >
      <img
        src={SITE_CONFIG.logoPath}
        alt="Nexus Entertainments dragon shield crest logo"
        onError={() => setFailed(true)}
        className={`h-full w-full select-none object-cover object-[50%_53%] scale-[1.42] mix-blend-screen ${filterClass}`}
      />
    </span>
  );
}
