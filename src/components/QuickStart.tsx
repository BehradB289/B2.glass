import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Code2 } from 'lucide-react';
import { computeMercuryIndicatorRect } from '../utils/glassTokens';

type SnippetTab = 'html' | 'react' | 'tailwind';

const SNIPPETS: Record<SnippetTab, { label: string; filename: string; code: string }> = {
  html: {
    label: 'HTML / CSS',
    filename: 'index.html',
    code: `<!-- 1. Include b2glass.css and b2glass.js -->
<link rel="stylesheet" href="./b2glass/b2glass.css" />
<script src="./b2glass/b2glass.js" defer></script>

<!-- 2. Apply optical glass tiers & pointer-reactive rim classes -->
<article class="b2-glass-liquid b2-reactive b2-tilt b2-card">
  <h2>Obsidian Liquid Glass</h2>
  <p>Zero dependencies, GPU-composited optical refraction.</p>
  <button class="b2-btn b2-btn-primary b2-magnetic b2-press">
    Launch Experience
  </button>
</article>

<!-- 3. Initialize pointer specular tracking & SVG optical filters -->
<script>
  window.addEventListener('DOMContentLoaded', () => {
    window.B2Glass.init({ tiltIntensity: 7, refractionScale: 18 });
  });
</script>`,
  },
  react: {
    label: 'React',
    filename: 'GlassPanel.tsx',
    code: `import { useEffect } from 'react';
import './b2glass/b2glass.css';
import './b2glass/b2glass.js';

export function GlassPanel() {
  useEffect(() => {
    window.B2Glass?.init({
      tiltIntensity: 6,
      magneticStrength: 0.15,
      refractionScale: 18,
    });
  }, []);

  return (
    <section className="b2-glass-crystal b2-reactive b2-card">
      <h3>Smoked Crystal Surface</h3>
      <button className="b2-btn b2-btn-primary b2-magnetic b2-press">
        Confirm Action
      </button>
    </section>
  );
}`,
  },
  tailwind: {
    label: 'Tailwind',
    filename: 'CardWithTailwind.tsx',
    code: `/* Import b2glass.css alongside @import "tailwindcss"; */
@import "tailwindcss";
@import "./b2glass/b2glass.css";

/* Compose optical tiers directly with Tailwind layout utilities */
export function ObsidianBentoCard() {
  return (
    <div className="b2-glass-obsidian b2-reactive b2-tilt p-6 sm:p-8 flex flex-col gap-4">
      <h3 className="text-xl font-semibold tracking-tight text-white">
        Precision Optical Layer
      </h3>
      <p className="text-sm leading-relaxed text-slate-300">
        Override --b2-blur, --b2-specular, and --b2-chroma on any wrapper.
      </p>
      <button className="b2-btn b2-btn-primary self-start">
        Copy Tokens
      </button>
    </div>
  );
}`,
  },
};

interface QuickStartProps {
  onCopySnippet: (label: string, code: string) => void;
}

export function QuickStart({ onCopySnippet }: QuickStartProps) {
  const [activeTab, setActiveTab] = useState<SnippetTab>('html');
  const [copied, setCopied] = useState(false);
  const [indicator, setIndicator] = useState({ x: 4, width: 98 });

  const trackRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const sync = () => {
      const track = trackRef.current;
      const active = btnRefs.current[activeTab];
      if (!track || !active) return;
      const rect = computeMercuryIndicatorRect(
        track.getBoundingClientRect().left,
        active.getBoundingClientRect().left,
        active.getBoundingClientRect().width,
      );
      setIndicator(rect);
    };
    sync();
    window.addEventListener('resize', sync);
    const track = trackRef.current;
    const observer =
      track && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
    if (track && observer) observer.observe(track);
    return () => {
      window.removeEventListener('resize', sync);
      observer?.disconnect();
    };
  }, [activeTab]);

  const current = SNIPPETS[activeTab];

  const handleCopy = () => {
    onCopySnippet(current.label, current.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="quickstart"
      className="scroll-mt-24 px-4 py-14 sm:scroll-mt-28 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-7 flex flex-col gap-5 sm:mb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7CE8FF]">Quick-Start Integration</p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Drop into any stack in under sixty seconds.
            </h2>
          </div>

          <div
            ref={trackRef}
            role="tablist"
            aria-label="Integration framework tabs"
            className="b2-tabs flex w-full sm:inline-flex sm:w-auto"
          >
            <span
              aria-hidden="true"
              className="b2-tab-indicator"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.x}px, 0, 0)`,
              }}
            />
            {(Object.keys(SNIPPETS) as SnippetTab[]).map((key) => (
              <button
                key={key}
                ref={(el) => {
                  btnRefs.current[key] = el;
                }}
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                onClick={() => {
                  setActiveTab(key);
                  setCopied(false);
                }}
                className="b2-tab flex-1 text-xs sm:flex-initial sm:text-sm"
              >
                {SNIPPETS[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="b2-glass-obsidian b2-reactive overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-3.5">
            <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[#98A6BE]">
              <Code2 className="h-4 w-4 shrink-0 text-[#7CE8FF]" aria-hidden="true" />
              <span className="truncate">{current.filename}</span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#E6EDF7] transition-colors hover:border-[#7CE8FF]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-[#7CE8FF]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#7CE8FF]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#98A6BE]" aria-hidden="true" />
                  <span>Copy Snippet</span>
                </>
              )}
            </button>
          </div>

          <pre
            role="tabpanel"
            className="overflow-x-auto bg-[#04060B]/80 p-4 font-mono text-[12px] leading-6 text-[#D8E4F6] sm:p-6 sm:text-[13px]"
          >
            <code>{current.code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
