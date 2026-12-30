import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Layers, Sparkles, Compass, Cpu } from 'lucide-react';

type GlassTier = 'subtle' | 'liquid' | 'crystal' | 'obsidian';

const TIER_INFO: Record<
  GlassTier,
  { label: string; className: string; blurFactor: string; summary: string }
> = {
  subtle: {
    label: 'Subtle',
    className: 'b2-glass-subtle',
    blurFactor: '0.60× blur',
    summary: 'Whisper-thin smoked veil for ambient backdrops and secondary captions.',
  },
  liquid: {
    label: 'Liquid',
    className: 'b2-glass-liquid',
    blurFactor: '1.00× blur',
    summary: 'Primary obsidian liquid glass with caustic inner rim and saturated refraction.',
  },
  crystal: {
    label: 'Crystal',
    className: 'b2-glass-crystal',
    blurFactor: '1.15× blur',
    summary: 'High-clarity smoked crystal with prismatic cyan, violet, and amber edge dispersion.',
  },
  obsidian: {
    label: 'Obsidian',
    className: 'b2-glass-obsidian',
    blurFactor: '1.35× blur',
    summary: 'Dense architectural monolith tuned for dialogs, floating docks, and high-legibility panels.',
  },
};

export function FeatureBento() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(true);
  const [selectedTier, setSelectedTier] = useState<GlassTier>('crystal');
  const [rimCoords, setRimCoords] = useState<{ x: number; y: number }>({ x: 50, y: 42 });
  const [springPulse, setSpringPulse] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSpecularTrack = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setRimCoords({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const triggerSpringPulse = () => {
    setSpringPulse(true);
    window.setTimeout(() => setSpringPulse(false), 520);
  };

  const activeTier = TIER_INFO[selectedTier];

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="scroll-mt-24 px-4 py-14 sm:scroll-mt-28 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <p className="text-xs font-medium text-[#7CE8FF]">Optical Architecture</p>
          <h2
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Four physical principles behind every obsidian surface.
          </h2>
        </div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* 01. True SVG Optical Refraction + Depth Tier Inspector */}
          <article
            className={`b2-glass-liquid b2-reactive b2-reveal p-5 sm:p-8 lg:col-span-7 ${
              revealed ? 'is-visible' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  01. True SVG Optical Refraction
                </h3>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#A3B0C6]">
                  Four layered depth classes combine compositor backdrop filters with an injected
                  SVG displacement pipeline for organic smoked-crystal refraction.
                </p>
              </div>
              <Layers className="h-5 w-5 shrink-0 text-[#7CE8FF]" aria-hidden="true" />
            </div>

            {/* Interactive Tier Selector (2×2 grid on mobile, inline flex on sm+) */}
            <div
              role="group"
              aria-label="Inspect optical depth tier"
              className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap"
            >
              {(Object.keys(TIER_INFO) as GlassTier[]).map((tierKey) => {
                const isSelected = selectedTier === tierKey;
                return (
                  <button
                    key={tierKey}
                    type="button"
                    onClick={() => setSelectedTier(tierKey)}
                    aria-pressed={isSelected}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-center font-mono text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#7CE8FF] sm:min-h-[34px] sm:rounded-lg ${
                      isSelected
                        ? 'border-[#7CE8FF]/55 bg-[#7CE8FF]/14 text-white'
                        : 'border-white/10 bg-black/35 text-[#98A6BE] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    .b2-glass-{tierKey}
                  </button>
                );
              })}
            </div>

            {/* Live Layered Specimen Preview */}
            <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#04060B] p-4 sm:mt-5 sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-6 h-40 w-40 rounded-full bg-[#7CE8FF]/28 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-10 h-44 w-44 rounded-full bg-[#A88CFF]/24 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-1/2 h-px bg-gradient-to-r from-transparent via-[#7CE8FF]/60 to-transparent"
              />

              <div className={`${activeTier.className} b2-reactive relative z-10 p-4 sm:p-5`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#7CE8FF]">
                    .{activeTier.className}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#C9D6EA]">
                    {activeTier.blurFactor}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#DDE6F5]">
                  {activeTier.summary}
                </p>
              </div>
            </div>
          </article>

          {/* 02. Real-Time Specular Rim Tracking (3D Tilt Monolith) */}
          <article
            onPointerMove={handleSpecularTrack}
            className={`b2-glass-obsidian b2-reactive b2-tilt b2-reveal flex flex-col justify-between p-5 sm:p-8 lg:col-span-5 ${
              revealed ? 'is-visible' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  02. Real-Time Specular Rim Tracking
                </h3>
                <Sparkles className="h-5 w-5 shrink-0 text-[#7CE8FF]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#A3B0C6]">
                Move your pointer over this obsidian monolith. Lightweight coordinate listeners
                update <code className="text-xs text-[#DCE6F5]">--mx</code> and{' '}
                <code className="text-xs text-[#DCE6F5]">--my</code> on a single animation frame
                to sweep prismatic rim light and 3D magnetic tilt across every edge.
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5 sm:mt-8">
              <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <span className="block text-[#8A99B4]">Specular Vector X</span>
                  <span className="mt-1 block text-base tabular-nums text-white">{rimCoords.x}%</span>
                </div>
                <div>
                  <span className="block text-[#8A99B4]">Specular Vector Y</span>
                  <span className="mt-1 block text-base tabular-nums text-white">{rimCoords.y}%</span>
                </div>
              </div>
            </div>
          </article>

          {/* 03. Mercury Spring Physics */}
          <article
            className={`b2-glass-crystal b2-reactive b2-reveal flex flex-col justify-between p-5 sm:p-8 lg:col-span-5 ${
              revealed ? 'is-visible' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  03. Mercury Spring Physics
                </h3>
                <Compass className="h-5 w-5 shrink-0 text-[#7CE8FF]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#A3B0C6]">
                Elastic press squish and liquid indicator glide animate strictly on GPU compositor
                layers (<code className="text-xs text-[#DCE6F5]">transform</code> and{' '}
                <code className="text-xs text-[#DCE6F5]">opacity</code>), settling under 240ms.
              </p>
            </div>

            <div className="mt-6">
              <div className="relative h-14 overflow-hidden rounded-xl border border-white/10 bg-black/45 p-2">
                <div
                  aria-hidden="true"
                  className="h-full w-20 rounded-lg border border-white/30 bg-gradient-to-r from-[#7CE8FF]/45 via-white/35 to-[#A88CFF]/40 shadow-[0_0_24px_rgba(124,232,255,0.35)] transition-transform duration-500"
                  style={{
                    transform: springPulse
                      ? 'translate3d(135%, 0, 0) scaleX(1.32) scaleY(0.86)'
                      : 'translate3d(0, 0, 0) scaleX(1) scaleY(1)',
                    transitionTimingFunction: 'cubic-bezier(0.34, 1.46, 0.64, 1)',
                  }}
                />
              </div>
              <button
                type="button"
                onClick={triggerSpringPulse}
                className="b2-btn b2-press mt-4 min-h-[44px] w-full text-xs"
              >
                Trigger Elastic Impulse
              </button>
            </div>
          </article>

          {/* 04. Zero-Dependency Universal Portability */}
          <article
            className={`b2-glass-liquid b2-reactive b2-reveal flex flex-col justify-between p-5 sm:p-8 lg:col-span-7 ${
              revealed ? 'is-visible' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                  04. Zero-Dependency Universal Portability
                </h3>
                <Cpu className="h-5 w-5 shrink-0 text-[#7CE8FF]" aria-hidden="true" />
              </div>
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#A3B0C6]">
                Copy two static files — <code className="text-xs text-[#DCE6F5]">b2glass.css</code>{' '}
                and <code className="text-xs text-[#DCE6F5]">b2glass.js</code> — into any codebase.
                No build plugin, no vendor runtime, and graceful reduced-motion fallbacks included.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 sm:mt-7 sm:grid-cols-4">
              <div>
                <span className="block text-xs text-[#8A99B4]">Stylesheet</span>
                <span className="mt-1 block font-mono text-sm font-medium tabular-nums text-white sm:text-base">
                  b2glass.css
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#8A99B4]">Physics Engine</span>
                <span className="mt-1 block font-mono text-sm font-medium tabular-nums text-white sm:text-base">
                  b2glass.js
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#8A99B4]">Frameworks</span>
                <span className="mt-1 block font-mono text-sm font-medium text-white sm:text-base">
                  Any Stack
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#8A99B4]">Reduced Motion</span>
                <span className="mt-1 block font-mono text-sm font-medium text-white sm:text-base">
                  Native CSS
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
