import { useState } from 'react';
import { ArrowDownRight, Check, Copy, Download } from 'lucide-react';
import { DraggableOpticalLens } from './DraggableOpticalLens';
import type { GlassTokens } from '../utils/glassTokens';

interface HeroSectionProps {
  tokens: GlassTokens;
  onDownloadCss: () => void;
  onCopyLink: () => void;
}

export function HeroSection({ tokens, onDownloadCss, onCopyLink }: HeroSectionProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopy = () => {
    onCopyLink();
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <section
      id="top"
      className="relative px-4 pt-8 pb-14 sm:px-6 sm:pt-16 sm:pb-24 lg:pt-20"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Proposition */}
        <div className="lg:col-span-6">
          <div className="mb-3.5 flex items-center gap-1.5 text-[11px] text-[#98A6BE] sm:mb-4 sm:gap-2 sm:text-xs">
            <span className="whitespace-nowrap">Obsidian Liquid Glass</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">Zero Dependencies</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">MIT</span>
          </div>

          <h1
            className="font-display text-[2.15rem] leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.55rem] lg:leading-[1.06]"
            style={{ textWrap: 'balance' }}
          >
            b2glass — Obsidian Liquid Glass,{' '}
            <span className="bg-gradient-to-r from-white via-[#9CEBFF] to-[#B7A6FF] bg-clip-text text-transparent">
              Perfected.
            </span>
          </h1>

          <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#A7B4CA] sm:mt-5 sm:text-lg">
            A framework-agnostic dark optical CSS library and lightweight light-tracking engine.
            Drop real SVG refraction, pointer-reactive specular rims, and mercury spring physics
            into any HTML, React, Vite, or Tailwind interface.
          </p>

          {/* Primary + Secondary CTAs: Crisp Mobile Bento Stack, Single Row Desktop */}
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center">
            <a
              href="#components"
              className="b2-btn b2-btn-primary b2-magnetic b2-press col-span-2 !min-h-[46px] !px-4 whitespace-nowrap sm:col-span-1 sm:!min-h-[42px] sm:shrink-0"
            >
              <span>Explore Playground</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadCss}
              className="b2-btn b2-reactive b2-magnetic b2-press !min-h-[44px] !px-3 text-xs whitespace-nowrap sm:!min-h-[42px] sm:!px-4 sm:text-sm sm:shrink-0"
            >
              <Download className="h-3.5 w-3.5 shrink-0 text-[#7CE8FF] sm:h-4 sm:w-4" aria-hidden="true" />
              <span>Download CSS</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="b2-btn b2-btn-ghost b2-reactive b2-press !min-h-[44px] !px-3 text-xs whitespace-nowrap sm:!min-h-[42px] sm:!px-3.5 sm:text-sm sm:shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#7CE8FF] sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#98A6BE] sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Copy CDN / CSS</span>
                </>
              )}
            </button>
          </div>

          {/* Quiet quantitative architecture specs (single-line tabular precision on mobile & desktop) */}
          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:mt-10 sm:gap-4 sm:pt-6">
            <div className="min-w-0">
              <dt className="truncate text-[11px] text-[#8D9CB5] sm:text-xs">Depth Tiers</dt>
              <dd className="mt-1 font-mono text-sm font-medium whitespace-nowrap tabular-nums text-white sm:text-lg">
                4 Layers
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="truncate text-[11px] text-[#8D9CB5] sm:text-xs">Dependencies</dt>
              <dd className="mt-1 font-mono text-sm font-medium whitespace-nowrap tabular-nums text-white sm:text-lg">
                0 Packages
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="truncate text-[11px] text-[#8D9CB5] sm:text-xs">Frame Target</dt>
              <dd className="mt-1 font-mono text-sm font-medium whitespace-nowrap tabular-nums text-white sm:text-lg">
                60 fps GPU
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Dominant Interactive Optical Stage */}
        <div className="lg:col-span-6">
          <DraggableOpticalLens
            blur={tokens.blur}
            refract={tokens.refract}
            chroma={tokens.chroma}
            specular={tokens.specular}
          />
        </div>
      </div>
    </section>
  );
}
