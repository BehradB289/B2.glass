import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { computeMercuryIndicatorRect } from '../utils/glassTokens';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { id: 'architecture', label: 'Architecture', href: '#architecture' },
  { id: 'animations', label: 'Animations', href: '#animations' },
  { id: 'components', label: 'Components', href: '#components' },
  { id: 'tuner', label: 'Physics Tuner', href: '#tuner' },
  { id: 'quickstart', label: 'Quick Start', href: '#quickstart' },
] as const;

interface NavbarProps {
  onDownloadCss: () => void;
}

export function Navbar({ onDownloadCss }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('architecture');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState<{ x: number; width: number; stretching: boolean }>({
    x: 4,
    width: 96,
    stretching: false,
  });

  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const updateIndicator = (id: string, animateStretch = false) => {
    const track = trackRef.current;
    const target = itemRefs.current[id];
    if (!track || !target) return;
    const rect = computeMercuryIndicatorRect(
      track.getBoundingClientRect().left,
      target.getBoundingClientRect().left,
      target.getBoundingClientRect().width,
    );
    setIndicator({ x: rect.x, width: rect.width, stretching: animateStretch });
    if (animateStretch) {
      window.setTimeout(() => {
        setIndicator((prev) => ({ ...prev, stretching: false }));
      }, 210);
    }
  };

  useEffect(() => {
    updateIndicator(activeId, false);
    const onResize = () => updateIndicator(activeId, false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeId]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-[1200px]">
        <div className="b2-glass-obsidian b2-reactive flex items-center justify-between gap-2 rounded-full px-3.5 py-2 sm:gap-6 sm:px-6 sm:py-2.5 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2 whitespace-nowrap shrink-0 font-display text-base font-semibold tracking-tight text-white sm:gap-2.5 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7CE8FF]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 sm:h-6 sm:w-6"
            >
              <defs>
                <linearGradient id="b2-mark-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" />
                  <stop offset="0.5" stopColor="#7CE8FF" />
                  <stop offset="1" stopColor="#A88CFF" />
                </linearGradient>
              </defs>
              <rect
                x="2.5"
                y="2.5"
                width="19"
                height="19"
                rx="6"
                fill="rgba(124,232,255,0.08)"
                stroke="url(#b2-mark-grad)"
                strokeWidth="1.5"
              />
              <path
                d="M7.5 14.5C9 10.5 11.5 8.5 16.5 8.5C15 12.5 12.5 15.5 7.5 14.5Z"
                fill="url(#b2-mark-grad)"
                fillOpacity="0.88"
              />
            </svg>
            <span>b2glass</span>
          </a>

          {/* Zone 2: 5 single-line nav links with liquid mercury indicator */}
          <nav aria-label="Primary navigation" className="hidden md:block">
            <div
              ref={trackRef}
              className="relative inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/35 p-1"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full border border-white/25 bg-gradient-to-b from-white/18 to-[#7CE8FF]/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_18px_-6px_rgba(124,232,255,0.32)] transition-[transform,width] duration-300"
                style={{
                  width: `${indicator.width}px`,
                  transform: `translate3d(${indicator.x}px, 0, 0) scaleX(${indicator.stretching ? 1.12 : 1})`,
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.46, 0.64, 1)',
                }}
              />
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[item.id] = el;
                    }}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      updateIndicator(item.id, true);
                    }}
                    className={`relative z-10 rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CE8FF] ${
                      isActive ? 'text-white' : 'text-[#98A6BE] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onDownloadCss}
              className="b2-btn b2-btn-primary b2-magnetic b2-press !min-h-[36px] !rounded-full !px-3.5 !py-1.5 text-xs sm:!min-h-[38px] sm:!px-4 sm:!py-2 sm:text-sm whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CSS</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#E6EDF7] transition-colors hover:border-[#7CE8FF]/45 md:hidden focus-visible:outline-2 focus-visible:outline-[#7CE8FF]"
            >
              {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="b2-glass-obsidian b2-drawer-enter mt-2 flex flex-col gap-1 p-2.5 md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveId(item.id);
                  setMobileOpen(false);
                }}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeId === item.id
                    ? 'bg-white/10 text-white'
                    : 'text-[#98A6BE] hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {activeId === item.id && (
                  <span className="font-mono text-[11px] text-[#6CE8FF]">Active</span>
                )}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
