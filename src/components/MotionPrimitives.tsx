import {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

/* -------------------------------------------------------------------------- */
/* ScrollProgressBar — subtle champagne-gold progress hairline along header   */
/* -------------------------------------------------------------------------- */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent overflow-hidden"
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-[#D4A853]/60 via-[#E2BC6F] to-[#D4A853]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollReveal — instant-legibility wrapper (never hides content at opacity 0)*/
/* -------------------------------------------------------------------------- */
interface ScrollRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  distance = 10,
  className = '',
  style,
  ...rest
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [settled, setSettled] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Only apply a subtle vertical settle to elements starting below the fold;
    // keep opacity strictly at 1 so scrolling never reveals a blank space.
    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.98) return;

    setSettled(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSettled(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0, rootMargin: '160px 0px 160px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const revealStyle: CSSProperties = {
    opacity: 1,
    transform: settled ? 'translate3d(0, 0, 0)' : `translate3d(0, ${distance}px, 0)`,
    transitionProperty: 'transform',
    transitionDuration: '320ms',
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDelay: `${Math.min(delay, 90)}ms`,
    ...style,
  };

  return (
    <div ref={ref} className={className} style={revealStyle} {...rest}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BlurTextReveal — crisp per-word entrance keeping headline immediately seen */
/* -------------------------------------------------------------------------- */
interface BlurTextRevealProps {
  text: string;
  className?: string;
  startDelay?: number;
  wordStep?: number;
}

export function BlurTextReveal({
  text,
  className = '',
  startDelay = 0,
  wordStep = 35,
}: BlurTextRevealProps) {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    setMounted(false);
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block will-change-transform"
          style={{
            opacity: 1,
            transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 8px, 0)',
            transitionProperty: 'transform',
            transitionDuration: '360ms',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            transitionDelay: `${startDelay + index * wordStep}ms`,
            marginRight: index < words.length - 1 ? '0.26em' : undefined,
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* SpotlightCard — React Bits-inspired pointer-tracking warm radial sheen     */
/* -------------------------------------------------------------------------- */
interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(212, 168, 83, 0.14)',
  ...rest
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spotlight-x', `${x}px`);
    el.style.setProperty('--spotlight-y', `${y}px`);
    el.style.setProperty('--spotlight-opacity', '1');
  };

  const handleMouseLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--spotlight-opacity', '0');
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card relative overflow-hidden ${className}`}
      style={
        {
          '--spotlight-color': spotlightColor,
        } as CSSProperties
      }
      {...rest}
    >
      <div aria-hidden="true" className="spotlight-overlay pointer-events-none absolute inset-0 z-0" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* MagneticButton — subtle cursor-attracted primary action button             */
/* -------------------------------------------------------------------------- */
interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
}

export function MagneticButton({
  children,
  strength = 0.22,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
      ref.current.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: MouseEvent<HTMLButtonElement>) => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`magnetic-btn ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
