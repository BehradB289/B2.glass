import { useCallback, useEffect, useState } from 'react';
import { CausticsCanvas } from './components/CausticsCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureBento } from './components/FeatureBento';
import { AnimationGallery } from './components/AnimationGallery';
import { ComponentLab } from './components/ComponentLab';
import { PhysicsTuner } from './components/PhysicsTuner';
import { QuickStart } from './components/QuickStart';
import { ToastStack } from './components/ToastStack';
import type { GlassToastItem, ToastVariant } from './components/ToastStack';
import { Footer } from './components/Footer';
import {
  DEFAULT_GLASS_TOKENS,
  applyTokensToCssText,
  clampGlassTokens,
  serializeCssTokens,
} from './utils/glassTokens';
import type { GlassPresetId, GlassTokens } from './utils/glassTokens';
import { applyGlassTokensToRoot, initB2GlassEngine } from './utils/b2glassBridge';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [tokens, setTokens] = useState<GlassTokens>(() => ({ ...DEFAULT_GLASS_TOKENS }));
  const [activePreset, setActivePreset] = useState<GlassPresetId | null>('obsidian');
  const [causticsEnabled, setCausticsEnabled] = useState(true);
  const [specularEnabled, setSpecularEnabled] = useState(true);
  const [chromaEnabled, setChromaEnabled] = useState(true);
  const [toasts, setToasts] = useState<GlassToastItem[]>([]);

  const pushToast = useCallback(
    (title: string, description: string, variant: ToastVariant = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 640;
      const maxVisible = isCompactViewport ? 1 : 2;
      setToasts((prev) => {
        const filtered = prev.filter((item) => item.title !== title);
        const kept = maxVisible <= 1 ? [] : filtered.slice(-(maxVisible - 1));
        return [...kept, { id, title, description, variant }];
      });
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3800);
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Initialize vanilla b2glass.js engine once mounted
  useEffect(() => {
    initB2GlassEngine(DEFAULT_GLASS_TOKENS.refract);
    const timer = window.setTimeout(() => {
      initB2GlassEngine(DEFAULT_GLASS_TOKENS.refract);
    }, 150);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync live optical CSS custom properties to :root
  useEffect(() => {
    applyGlassTokensToRoot(tokens, {
      specularEnabled,
      chromaEnabled,
    });
  }, [tokens, specularEnabled, chromaEnabled]);

  const handleTokensChange = useCallback(
    (next: GlassTokens, presetId?: GlassPresetId | null) => {
      setTokens(clampGlassTokens(next));
      setActivePreset(presetId ?? null);
    },
    [],
  );

  const handleDownloadCss = useCallback(async () => {
    try {
      const response = await fetch('./b2glass/b2glass.css');
      const rawCss = response.ok ? await response.text() : serializeCssTokens(tokens);
      const customizedCss = applyTokensToCssText(rawCss, tokens);
      const blob = new Blob([customizedCss], { type: 'text/css;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'b2glass.css';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      pushToast(
        'Downloaded b2glass.css',
        'Includes your current Live Physics Tuner token values.',
        'success',
      );
    } catch {
      pushToast(
        'Export Ready',
        'Copied custom CSS tokens directly to clipboard instead.',
        'info',
      );
      void copyText(serializeCssTokens(tokens));
    }
  }, [tokens, pushToast]);

  const handleCopyTokens = useCallback(() => {
    void copyText(serializeCssTokens(tokens));
    pushToast(
      'Copied Custom CSS Tokens',
      'Paste the :root block after b2glass.css in your project.',
      'success',
    );
  }, [tokens, pushToast]);

  const handleCopyCdnLink = useCallback(() => {
    const snippet = `<link rel="stylesheet" href="./b2glass/b2glass.css" />\n<script src="./b2glass/b2glass.js" defer></script>`;
    void copyText(snippet);
    pushToast(
      'Copied Library Embed Tags',
      'Ready to drop into your HTML <head>.',
      'info',
    );
  }, [pushToast]);

  const handleCopySnippet = useCallback(
    (label: string, code: string) => {
      void copyText(code);
      pushToast(
        `Copied ${label}`,
        'Markup snippet copied to your clipboard.',
        'success',
      );
    },
    [pushToast],
  );

  return (
    <div className="relative min-h-screen text-[#EEF3FB]">
      <CausticsCanvas enabled={causticsEnabled} refractScale={tokens.refract} />
      <Navbar onDownloadCss={handleDownloadCss} />

      <main>
        <HeroSection
          tokens={tokens}
          onDownloadCss={handleDownloadCss}
          onCopyLink={handleCopyCdnLink}
        />

        <FeatureBento />

        <AnimationGallery onCopyClass={handleCopySnippet} />

        {/* Interactive Component Lab + Live Glass Physics Tuner Studio */}
        <section
          id="components"
          className="scroll-mt-24 px-4 py-14 sm:scroll-mt-28 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-[1200px]">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="text-xs font-medium text-[#7CE8FF]">Interactive Test Studio</p>
              <h2
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Stress-test every component and tune the optics live.
              </h2>
            </div>

            <div className="grid grid-cols-1 items-start gap-5 sm:gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ComponentLab
                  causticsEnabled={causticsEnabled}
                  onToggleCaustics={() => setCausticsEnabled((v) => !v)}
                  specularEnabled={specularEnabled}
                  onToggleSpecular={() => setSpecularEnabled((v) => !v)}
                  chromaEnabled={chromaEnabled}
                  onToggleChroma={() => setChromaEnabled((v) => !v)}
                  onTriggerToast={pushToast}
                />
              </div>

              <div className="lg:col-span-4">
                <PhysicsTuner
                  tokens={tokens}
                  activePreset={activePreset}
                  onChangeTokens={handleTokensChange}
                  onCopyTokens={handleCopyTokens}
                  onDownloadCss={handleDownloadCss}
                />
              </div>
            </div>
          </div>
        </section>

        <QuickStart onCopySnippet={handleCopySnippet} />
      </main>

      <Footer onDownloadCss={handleDownloadCss} />
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
