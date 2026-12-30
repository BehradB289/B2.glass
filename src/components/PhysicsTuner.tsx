import { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Sliders } from 'lucide-react';
import {
  DEFAULT_GLASS_TOKENS,
  GLASS_PRESETS,
  TOKEN_LIMITS,
  serializeCssTokens,
} from '../utils/glassTokens';
import type { GlassPresetId, GlassTokens } from '../utils/glassTokens';

interface PhysicsTunerProps {
  tokens: GlassTokens;
  activePreset: GlassPresetId | null;
  onChangeTokens: (next: GlassTokens, presetId?: GlassPresetId | null) => void;
  onCopyTokens: () => void;
  onDownloadCss: () => void;
}

export function PhysicsTuner({
  tokens,
  activePreset,
  onChangeTokens,
  onCopyTokens,
  onDownloadCss,
}: PhysicsTunerProps) {
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof GlassTokens>(key: K, value: number) => {
    onChangeTokens({ ...tokens, [key]: value }, null);
  };

  const handleCopy = () => {
    onCopyTokens();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const cssBlock = serializeCssTokens(tokens);

  return (
    <aside
      id="tuner"
      aria-label="Live Glass Physics Tuner"
      className="b2-glass-obsidian b2-reactive scroll-mt-24 p-5 sm:scroll-mt-28 sm:p-6 lg:sticky lg:top-24"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#7CE8FF]">Live Engine Controls</p>
          <h3 className="mt-1 font-display text-xl font-semibold text-white">
            Glass Physics Tuner
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onChangeTokens({ ...DEFAULT_GLASS_TOKENS }, 'obsidian')}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#C9D6EA] transition-colors hover:border-[#7CE8FF]/45 hover:text-white focus-visible:outline-2 focus-visible:outline-[#7CE8FF]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <p className="mt-2 text-sm text-[#98A6BE]">
        Adjust optical tokens in real time. Every surface across the page updates live.
      </p>

      {/* Preset selector */}
      <div
        role="group"
        aria-label="Glass material presets"
        className="mt-5 grid grid-cols-2 gap-2"
      >
        {GLASS_PRESETS.map((preset) => {
          const selected = activePreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChangeTokens({ ...preset.tokens }, preset.id)}
              aria-pressed={selected}
              className={`min-h-[42px] rounded-xl border px-3 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#7CE8FF] ${
                selected
                  ? 'border-[#7CE8FF]/60 bg-[#7CE8FF]/14 text-white'
                  : 'border-white/10 bg-black/35 text-[#98A6BE] hover:border-white/25 hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* 6 Optical Sliders */}
      <div className="mt-6 space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="tuner-blur" className="font-medium text-[#DCE6F5]">
              Blur Intensity
            </label>
            <span className="font-mono tabular-nums text-[#7CE8FF]">{tokens.blur}px</span>
          </div>
          <input
            id="tuner-blur"
            type="range"
            min={TOKEN_LIMITS.blur.min}
            max={TOKEN_LIMITS.blur.max}
            step={1}
            value={tokens.blur}
            onChange={(e) => updateField('blur', Number(e.target.value))}
            className="b2-slider"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="tuner-refract" className="font-medium text-[#DCE6F5]">
              Optical Refraction Scale
            </label>
            <span className="font-mono tabular-nums text-[#7CE8FF]">{tokens.refract}</span>
          </div>
          <input
            id="tuner-refract"
            type="range"
            min={TOKEN_LIMITS.refract.min}
            max={TOKEN_LIMITS.refract.max}
            step={1}
            value={tokens.refract}
            onChange={(e) => updateField('refract', Number(e.target.value))}
            className="b2-slider"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="tuner-specular" className="font-medium text-[#DCE6F5]">
              Specular Rim Brightness
            </label>
            <span className="font-mono tabular-nums text-[#7CE8FF]">
              {Math.round(tokens.specular * 100)}%
            </span>
          </div>
          <input
            id="tuner-specular"
            type="range"
            min={TOKEN_LIMITS.specular.min}
            max={TOKEN_LIMITS.specular.max}
            step={0.01}
            value={tokens.specular}
            onChange={(e) => updateField('specular', Number(e.target.value))}
            className="b2-slider"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="tuner-chroma" className="font-medium text-[#DCE6F5]">
              Chromatic Dispersion
            </label>
            <span className="font-mono tabular-nums text-[#7CE8FF]">
              {Math.round(tokens.chroma * 100)}%
            </span>
          </div>
          <input
            id="tuner-chroma"
            type="range"
            min={TOKEN_LIMITS.chroma.min}
            max={TOKEN_LIMITS.chroma.max}
            step={0.01}
            value={tokens.chroma}
            onChange={(e) => updateField('chroma', Number(e.target.value))}
            className="b2-slider"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="tuner-opacity" className="font-medium text-[#DCE6F5]">
              Surface Tint Opacity
            </label>
            <span className="font-mono tabular-nums text-[#7CE8FF]">
              {Math.round(tokens.bgOpacity * 100)}%
            </span>
          </div>
          <input
            id="tuner-opacity"
            type="range"
            min={TOKEN_LIMITS.bgOpacity.min}
            max={TOKEN_LIMITS.bgOpacity.max}
            step={0.01}
            value={tokens.bgOpacity}
            onChange={(e) => updateField('bgOpacity', Number(e.target.value))}
            className="b2-slider"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label htmlFor="tuner-radius" className="font-medium text-[#DCE6F5]">
              Border Radius
            </label>
            <span className="font-mono tabular-nums text-[#7CE8FF]">{tokens.radius}px</span>
          </div>
          <input
            id="tuner-radius"
            type="range"
            min={TOKEN_LIMITS.radius.min}
            max={TOKEN_LIMITS.radius.max}
            step={1}
            value={tokens.radius}
            onChange={(e) => updateField('radius', Number(e.target.value))}
            className="b2-slider"
          />
        </div>
      </div>

      {/* Live Token Readout */}
      <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#04060B]">
        <div className="flex items-center justify-between border-b border-white/8 px-3.5 py-2 text-xs text-[#8D9CB5]">
          <span className="flex items-center gap-1.5 font-mono">
            <Sliders className="h-3.5 w-3.5 text-[#7CE8FF]" aria-hidden="true" />
            <span>tokens.css</span>
          </span>
          <span className="font-mono">Live Output</span>
        </div>
        <pre
          data-testid="live-css-tokens"
          className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-[#C9D6EA]"
        >
          <code>{cssBlock}</code>
        </pre>
      </div>

      {/* Export Actions */}
      <div className="mt-5 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="b2-btn b2-btn-primary b2-press w-full"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Copied Custom CSS Tokens</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Custom CSS Tokens</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onDownloadCss}
          className="b2-btn b2-reactive b2-press w-full"
        >
          <Download className="h-4 w-4 text-[#7CE8FF]" aria-hidden="true" />
          <span>Download b2glass.css</span>
        </button>
      </div>
    </aside>
  );
}
