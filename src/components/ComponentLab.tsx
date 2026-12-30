import { useEffect, useRef, useState } from 'react';
import type { FormEvent, PointerEvent } from 'react';
import {
  Bell,
  CheckCircle2,
  Compass,
  Folder,
  Layers,
  Palette,
  Sliders,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import {
  computeDockItemScale,
  computeMercuryIndicatorRect,
  validateObsidianInput,
} from '../utils/glassTokens';
import type { ToastVariant } from './ToastStack';

interface ComponentLabProps {
  causticsEnabled: boolean;
  onToggleCaustics: () => void;
  specularEnabled: boolean;
  onToggleSpecular: () => void;
  chromaEnabled: boolean;
  onToggleChroma: () => void;
  onTriggerToast: (title: string, description: string, variant: ToastVariant) => void;
}

const LAB_TABS = [
  {
    id: 'refraction',
    label: 'Refraction',
    summary: 'SVG feTurbulence + feDisplacementMap bends underlying light ribbons across curved crystal bounds.',
    metric: 'IOR 1.52',
  },
  {
    id: 'specular',
    label: 'Specular',
    summary: 'Pointer-tracked radial gradients illuminate a 1px hairline perimeter without expensive box-shadow repaints.',
    metric: '1px Rim Mask',
  },
  {
    id: 'chromatic',
    label: 'Chromatic',
    summary: 'Subtle cyan, violet, and warm amber inner edge offsets evoke high-index smoked obsidian prisms.',
    metric: 'RGB Edge Split',
  },
] as const;

const DOCK_ITEMS = [
  { id: 'finder', label: 'Surfaces', icon: Layers },
  { id: 'optics', label: 'Optics', icon: Sparkles },
  { id: 'palette', label: 'Spectrum', icon: Palette },
  { id: 'sliders', label: 'Physics', icon: Sliders },
  { id: 'terminal', label: 'Tokens', icon: Terminal },
  { id: 'compass', label: 'Motion', icon: Compass },
  { id: 'files', label: 'Library', icon: Folder },
] as const;

export function ComponentLab({
  causticsEnabled,
  onToggleCaustics,
  specularEnabled,
  onToggleSpecular,
  chromaEnabled,
  onToggleChroma,
  onTriggerToast,
}: ComponentLabProps) {
  const [pressCount, setPressCount] = useState(0);
  const [activeTabId, setActiveTabId] = useState<(typeof LAB_TABS)[number]['id']>('refraction');
  const [tabIndicator, setTabIndicator] = useState({ x: 4, width: 92 });
  const [elasticLevel, setElasticLevel] = useState(64);

  // Obsidian Input validation state
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [submittedHandle, setSubmittedHandle] = useState<string | null>(null);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);

  // Liquid Dock magnification physics state
  const [dockPointerX, setDockPointerX] = useState<number | null>(null);
  const [activeDockId, setActiveDockId] = useState<string>('optics');
  const [bouncingDockId, setBouncingDockId] = useState<string | null>(null);
  const dockItemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const tabTrackRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const syncTab = () => {
      const track = tabTrackRef.current;
      const activeBtn = tabButtonRefs.current[activeTabId];
      if (!track || !activeBtn) return;
      const rect = computeMercuryIndicatorRect(
        track.getBoundingClientRect().left,
        activeBtn.getBoundingClientRect().left,
        activeBtn.getBoundingClientRect().width,
      );
      setTabIndicator(rect);
    };
    syncTab();
    window.addEventListener('resize', syncTab);
    const track = tabTrackRef.current;
    const observer =
      track && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncTab) : null;
    if (track && observer) observer.observe(track);
    return () => {
      window.removeEventListener('resize', syncTab);
      observer?.disconnect();
    };
  }, [activeTabId]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleInputSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateObsidianInput(inputValue);
    if (!result.valid) {
      setInputError(result.error);
      setSubmittedHandle(null);
      return;
    }
    const clean = inputValue.trim();
    setInputError(null);
    setSubmittedHandle(clean);
    onTriggerToast('Obsidian Input Verified', `Captured "${clean}" with live specular validation.`, 'success');
  };

  const handleDockPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    // Only apply continuous cursor magnification for mouse/pen so mobile taps never stick enlarged
    if (e.pointerType !== 'mouse') return;
    setDockPointerX(e.clientX);
  };

  const activeTab = LAB_TABS.find((t) => t.id === activeTabId) ?? LAB_TABS[0];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* 1. Magnetic Liquid Buttons */}
      <div className="b2-glass-liquid b2-reactive p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-white">
            Magnetic Liquid Buttons
          </h3>
          <span className="font-mono text-xs tabular-nums text-[#98A6BE]">
            Presses recorded: {pressCount}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-[#98A6BE]">
          Hover for subtle magnetic pull and click to test elastic press squish.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <button
            type="button"
            onClick={() => setPressCount((c) => c + 1)}
            className="b2-btn b2-btn-primary b2-magnetic b2-press !min-h-[44px] !px-3 text-xs sm:!px-5 sm:text-sm"
          >
            Liquid Primary
          </button>
          <button
            type="button"
            onClick={() => setPressCount((c) => c + 1)}
            className="b2-btn b2-reactive b2-magnetic b2-press !min-h-[44px] !px-3 text-xs sm:!px-5 sm:text-sm"
          >
            Smoked Crystal
          </button>
          <button
            type="button"
            onClick={() => setPressCount((c) => c + 1)}
            className="b2-btn b2-btn-ghost b2-reactive b2-press !min-h-[44px] !px-3 text-xs sm:!px-5 sm:text-sm"
          >
            Ghost Rim
          </button>
          <button
            type="button"
            disabled
            className="b2-btn !min-h-[44px] !px-3 text-xs sm:!px-5 sm:text-sm"
          >
            Disabled
          </button>
        </div>
      </div>

      {/* 2. Fluid Mercury Tabs + Morphing Toggles */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        <div className="b2-glass-liquid b2-reactive p-5 sm:p-6">
          <h3 className="font-display text-lg font-semibold text-white">Fluid Mercury Tabs</h3>
          <p className="mt-1.5 text-sm text-[#98A6BE]">
            Active indicator glides across tabs with elastic spring overshoot.
          </p>

          <div
            ref={tabTrackRef}
            role="tablist"
            aria-label="Optical property preview"
            className="b2-tabs mt-5 flex w-full sm:inline-flex sm:w-auto"
          >
            <span
              aria-hidden="true"
              className="b2-tab-indicator"
              style={{
                width: `${tabIndicator.width}px`,
                transform: `translate3d(${tabIndicator.x}px, 0, 0)`,
              }}
            />
            {LAB_TABS.map((tab) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabButtonRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={activeTabId === tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className="b2-tab flex-1 text-xs sm:flex-initial sm:text-sm"
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="mt-4 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between text-xs font-mono text-[#7CE8FF]">
              <span>{activeTab.label} Layer</span>
              <span>{activeTab.metric}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#C9D6EA]">{activeTab.summary}</p>
          </div>
        </div>

        {/* Morphing Toggles wired to real live engine switches */}
        <div className="b2-glass-liquid b2-reactive p-5 sm:p-6">
          <h3 className="font-display text-lg font-semibold text-white">Morphing Toggles</h3>
          <p className="mt-1.5 text-sm text-[#98A6BE]">
            Live optical switches controlling active shaders and rim shaders across this page.
          </p>

          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span id="toggle-caustics-label" className="block text-sm font-medium text-white">
                  Ambient Fluid Caustics
                </span>
                <span className="text-xs text-[#8D9CB5]">
                  {causticsEnabled ? 'Active canvas ribbons' : 'Static void background'}
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-labelledby="toggle-caustics-label"
                aria-checked={causticsEnabled}
                onClick={onToggleCaustics}
                className="b2-toggle shrink-0"
              >
                <span className="b2-toggle-thumb" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span id="toggle-specular-label" className="block text-sm font-medium text-white">
                  Specular Rim Light
                </span>
                <span className="text-xs text-[#8D9CB5]">
                  {specularEnabled ? 'Tracking cursor perimeter' : 'Rim highlights muted'}
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-labelledby="toggle-specular-label"
                aria-checked={specularEnabled}
                onClick={onToggleSpecular}
                className="b2-toggle shrink-0"
              >
                <span className="b2-toggle-thumb" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span id="toggle-chroma-label" className="block text-sm font-medium text-white">
                  Chromatic Edge Dispersion
                </span>
                <span className="text-xs text-[#8D9CB5]">
                  {chromaEnabled ? 'Prismatic RGB curvature rim' : 'Monochrome silver rim'}
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-labelledby="toggle-chroma-label"
                aria-checked={chromaEnabled}
                onClick={onToggleChroma}
                className="b2-toggle shrink-0"
              >
                <span className="b2-toggle-thumb" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Elastic Range Slider + Glowing Obsidian Input */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        <div className="b2-glass-liquid b2-reactive p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="elastic-slider" className="font-display text-lg font-semibold text-white">
              Elastic Range Slider
            </label>
            <span className="font-mono text-sm tabular-nums text-[#7CE8FF]">{elasticLevel}%</span>
          </div>
          <p className="mt-1.5 text-sm text-[#98A6BE]">
            Drag the crystalline thumb to feel elastic stretch on press.
          </p>

          <div className="mt-5">
            <div className="py-2">
              <input
                id="elastic-slider"
                type="range"
                min={0}
                max={100}
                value={elasticLevel}
                onChange={(e) => setElasticLevel(Number(e.target.value))}
                className="b2-slider"
              />
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#7CE8FF] via-[#B4D8FF] to-[#A88CFF] transition-transform duration-150 origin-left"
                style={{ transform: `scaleX(${elasticLevel / 100})` }}
              />
            </div>
          </div>
        </div>

        {/* Glowing Obsidian Input */}
        <div className="b2-glass-liquid b2-reactive p-5 sm:p-6">
          <h3 className="font-display text-lg font-semibold text-white">Glowing Obsidian Input</h3>
          <p className="mt-1.5 text-sm text-[#98A6BE]">
            Focus ring illuminates with cyan rim refraction and live field validation.
          </p>

          <form onSubmit={handleInputSubmit} noValidate className="mt-4 space-y-3">
            <div>
              <label htmlFor="obsidian-test-input" className="sr-only">
                Email or CSS token handle
              </label>
              <div className="flex gap-2">
                <input
                  id="obsidian-test-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (inputError) setInputError(null);
                  }}
                  placeholder="optics@b2glass.dev"
                  aria-invalid={Boolean(inputError)}
                  aria-describedby={inputError ? 'obsidian-input-error' : undefined}
                  className="b2-input min-w-0 flex-1"
                />
                <button type="submit" className="b2-btn b2-btn-primary !px-4 shrink-0">
                  Verify
                </button>
              </div>
            </div>

            {inputError && (
              <p id="obsidian-input-error" role="alert" className="text-xs text-[#FFA8A8]">
                {inputError}
              </p>
            )}
            {submittedHandle && !inputError && (
              <p className="flex items-center gap-1.5 text-xs text-[#7CE8FF]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Verified input: {submittedHandle}</span>
              </p>
            )}
          </form>
        </div>
      </div>

      {/* 4. Floating Glass Modal + Glass Toast Notifications */}
      <div className="b2-glass-liquid b2-reactive p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold text-white">
              Floating Glass Modal & Toast Notifications
            </h3>
            <p className="mt-1 text-sm text-[#98A6BE]">
              Test elevated obsidian dialogs and compositor-animated glass toast alerts.
            </p>
          </div>
          <Bell className="h-5 w-5 shrink-0 text-[#7CE8FF]" aria-hidden="true" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="b2-btn b2-btn-primary b2-press !min-h-[44px] !px-3 text-xs sm:!px-5 sm:text-sm"
          >
            Open Glass Modal
          </button>
          <button
            type="button"
            onClick={() =>
              onTriggerToast(
                'Optical Filter Synced',
                'SVG displacement pipeline is running at 60 fps.',
                'info',
              )
            }
            className="b2-btn b2-reactive b2-press !min-h-[44px] !px-3 text-xs sm:!px-5 sm:text-sm"
          >
            Info Toast
          </button>
          <button
            type="button"
            onClick={() =>
              onTriggerToast(
                'Tokens Export Ready',
                'Custom CSS custom properties compiled without errors.',
                'success',
              )
            }
            className="b2-btn b2-reactive b2-press !min-h-[44px] !px-3 text-xs sm:!px-5 sm:text-sm"
          >
            Success Toast
          </button>
          <button
            type="button"
            onClick={() =>
              onTriggerToast(
                'Chromatic Prism Active',
                'Edge dispersion channels calibrated to smoked obsidian.',
                'prism',
              )
            }
            className="b2-btn b2-reactive b2-press !min-h-[44px] !px-3 text-xs sm:!px-5 sm:text-sm"
          >
            Prism Toast
          </button>
        </div>
      </div>

      {/* 5. macOS / visionOS-inspired Liquid Dock with Magnification Physics (Zero Clipping) */}
      <div className="b2-glass-crystal p-5 sm:p-6 overflow-visible">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Liquid Magnification Dock
            </h3>
            <p className="mt-1 text-sm text-[#98A6BE]">
              Hover on desktop for Gaussian magnification or tap any icon for silky spring feedback.
            </p>
          </div>
          <span className="font-mono text-xs text-[#6CE8FF]">
            Active: {DOCK_ITEMS.find((item) => item.id === activeDockId)?.label}
          </span>
        </div>

        <div className="mt-3 flex justify-center overflow-visible pt-6 pb-4 sm:mt-4 sm:pt-14 sm:pb-5">
          <div
            role="toolbar"
            aria-label="Liquid magnification dock"
            onPointerMove={handleDockPointerMove}
            onPointerLeave={() => setDockPointerX(null)}
            className="b2-dock b2-glass-obsidian"
          >
            {DOCK_ITEMS.map((item) => {
              const Icon = item.icon;
              const btnEl = dockItemRefs.current[item.id];
              const rect = btnEl?.getBoundingClientRect();
              const centerX = rect ? rect.left + rect.width / 2 : 0;
              const physics = rect
                ? computeDockItemScale(centerX, dockPointerX, 1.38, 108)
                : { scale: 1, liftY: 0 };
              const isSelected = activeDockId === item.id;
              const isBouncing = bouncingDockId === item.id;

              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    dockItemRefs.current[item.id] = el;
                  }}
                  type="button"
                  aria-label={`Select ${item.label} dock tool`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveDockId(item.id);
                    setDockPointerX(null);
                    setBouncingDockId(item.id);
                    window.setTimeout(() => {
                      setBouncingDockId((curr) => (curr === item.id ? null : curr));
                    }, 640);
                    onTriggerToast(
                      `${item.label} Focused`,
                      `Liquid dock switched active surface to ${item.label}.`,
                      'info',
                    );
                  }}
                  className={`b2-dock-item ${isBouncing ? 'b2-anim-tap-spring' : ''}`}
                  style={
                    isBouncing
                      ? undefined
                      : {
                          transform: `translate3d(0, ${physics.liftY}px, 0) scale(${physics.scale})`,
                        }
                  }
                >
                  <span className="b2-tooltip">{item.label}</span>
                  <Icon
                    className={`h-[18px] w-[18px] sm:h-5 sm:w-5 transition-colors ${
                      isSelected ? 'text-[#6CE8FF]' : 'text-[#DCE6F5]'
                    }`}
                    aria-hidden="true"
                  />
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2.5 h-1 w-4 rounded-full bg-[#6CE8FF] shadow-[0_0_10px_#6CE8FF]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Obsidian Glass Modal */}
      {modalOpen && (
        <div
          className="b2-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="b2-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="b2-modal b2-glass-obsidian b2-reactive">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#7CE8FF]">Tier 4 · .b2-glass-obsidian</p>
                <h4 id="b2-modal-title" className="mt-1 font-display text-2xl font-semibold text-white">
                  Obsidian Refraction Dialog
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#C9D6EA] transition-colors hover:border-[#7CE8FF]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-[#7CE8FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#B6C3D8]">
              Monolith obsidian surfaces elevate dialogs with 1.35× backdrop blur, subtle internal
              cyan caustics, and WCAG AA contrast over high-luminance backgrounds. Press{' '}
              <kbd className="rounded border border-white/15 bg-white/8 px-1.5 py-0.5 font-mono text-xs text-white">
                Esc
              </kbd>{' '}
              or click outside to dismiss.
            </p>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="b2-btn b2-btn-ghost"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onTriggerToast(
                    'Dialog Action Confirmed',
                    'Obsidian modal dismissed cleanly.',
                    'success',
                  );
                }}
                className="b2-btn b2-btn-primary"
              >
                Confirm Action
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
