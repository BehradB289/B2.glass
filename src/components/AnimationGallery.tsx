import { useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { Check, Copy, Pause, Play, Sparkles } from 'lucide-react';
import { computeGravityDropletOffset } from '../utils/glassTokens';

interface RippleWave {
  id: number;
  x: number;
  y: number;
}

interface AnimationGalleryProps {
  onCopyClass: (label: string, code: string) => void;
}

// Percentage coordinates so the magnetic droplet chamber scales cleanly from 320px to 1440px
const GRAVITY_NODES = [
  { id: 'n1', xPct: 22, yPct: 30, size: 22, hue: 'rgba(108,232,255,0.52)' },
  { id: 'n2', xPct: 50, yPct: 24, size: 18, hue: 'rgba(167,139,250,0.5)' },
  { id: 'n3', xPct: 78, yPct: 34, size: 24, hue: 'rgba(255,201,139,0.44)' },
  { id: 'n4', xPct: 34, yPct: 68, size: 26, hue: 'rgba(232,246,255,0.48)' },
  { id: 'n5', xPct: 66, yPct: 70, size: 20, hue: 'rgba(108,232,255,0.5)' },
] as const;

export function AnimationGallery({ onCopyClass }: AnimationGalleryProps) {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState<'silk' | 'native' | 'kinetic'>('native');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Interactive Dual Harmonic Optical Water Ripples
  const [ripples, setRipples] = useState<RippleWave[]>([{ id: 1, x: 50, y: 50 }]);
  const rippleCounterRef = useRef(2);

  // Interactive Magnetic Gravity Droplet Chamber
  const gravityStageRef = useRef<HTMLDivElement | null>(null);
  const [gravityPointer, setGravityPointer] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);

  const durationScale = speed === 'silk' ? 1.45 : speed === 'kinetic' ? 0.65 : 1;
  const playState = paused ? 'paused' : 'running';

  const copyClass = (id: string, className: string) => {
    onCopyClass(className, `<div class="b2-glass-crystal ${className}"></div>`);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  const spawnRipple = (xPct: number, yPct: number) => {
    const id = rippleCounterRef.current++;
    setRipples((prev) => [...prev.slice(-3), { id, x: xPct, y: yPct }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1750);
  };

  const handleRippleClick = (e: PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const yPct = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    spawnRipple(xPct, yPct);
  };

  const handleGravityMove = (e: PointerEvent<HTMLDivElement>) => {
    const stage = gravityStageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    setGravityPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      w: rect.width,
      h: rect.height,
    });
  };

  return (
    <section
      id="animations"
      className="scroll-mt-24 px-4 py-14 sm:scroll-mt-28 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Header & Global Motion Tempo Controls */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#6CE8FF]">Signature Motion Suite</p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              6 signature obsidian animations, engineered for pure silk.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9AA9C4]">
              Zero filler. Every motion primitive runs on GPU compositor layers and ships inside{' '}
              <code className="text-xs text-[#DCE6F5]">b2glass.css</code> — tap any stage or copy
              its class in one click.
            </p>
          </div>

          <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
            <div
              role="group"
              aria-label="Animation playback tempo"
              className="inline-flex flex-1 items-center gap-1 rounded-xl border border-white/12 bg-black/50 p-1 sm:flex-initial"
            >
              {([
                { id: 'silk', label: '0.75× Silk' },
                { id: 'native', label: '1× Native' },
                { id: 'kinetic', label: '1.5× Kinetic' },
              ] as const).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSpeed(mode.id)}
                  aria-pressed={speed === mode.id}
                  className={`min-h-[36px] flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#6CE8FF] sm:flex-initial ${
                    speed === mode.id
                      ? 'bg-white/14 text-white'
                      : 'text-[#9AA9C4] hover:text-white'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="b2-btn !min-h-[44px] !px-3.5 text-xs whitespace-nowrap shrink-0"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#6CE8FF]" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#6CE8FF]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 6 Curated Signature Liquid Animations (Symmetric 3×2 Desktop / 2×3 Tablet / 1×6 Mobile) */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* 01. Liquid Mercury Surface-Tension Morph */}
          <article className="b2-glass-liquid b2-reactive flex flex-col justify-between p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-white">
                  01. Liquid Mercury Morph
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9AA9C4]">
                  Surface-tension obsidian droplet morphing smoothly with an inner caustic meniscus.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyClass('a1', 'b2-anim-mercury-morph')}
                aria-label="Copy Liquid Mercury Morph class"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9AA9C4] transition-colors hover:border-[#6CE8FF]/50 hover:text-white"
              >
                {copiedId === 'a1' ? (
                  <Check className="h-4 w-4 text-[#6CE8FF]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="relative my-5 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#03050B]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-28 w-28 rounded-full bg-[#6CE8FF]/18 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="b2-anim-mercury-morph relative flex h-24 w-28 items-center justify-center border border-white/40"
                style={{
                  animationDuration: `${(9 * durationScale).toFixed(2)}s`,
                  animationPlayState: playState,
                  background:
                    'radial-gradient(circle at 30% 26%, rgba(255,255,255,0.62) 0%, rgba(108,232,255,0.34) 36%, rgba(167,139,250,0.28) 68%, rgba(7,11,22,0.92) 100%)',
                  boxShadow:
                    'inset 0 2px 5px rgba(255,255,255,0.65), inset 0 -6px 14px rgba(108,232,255,0.3), 0 0 38px -6px rgba(108,232,255,0.45)',
                }}
              >
                <span className="h-6 w-12 -translate-y-4 -rotate-12 rounded-full bg-gradient-to-b from-white/55 to-transparent blur-[1px]" />
              </div>
            </div>

            <code className="font-mono text-[11px] text-[#6CE8FF]">.b2-anim-mercury-morph</code>
          </article>

          {/* 02. Prismatic Border Flow (@property Orbiting Rim Beam) */}
          <article className="b2-glass-liquid b2-reactive flex flex-col justify-between p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-white">
                  02. Prismatic Border Flow
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9AA9C4]">
                  Pure-CSS orbiting liquid light beam tracing a razor-sharp 1.5px crystal perimeter.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyClass('a2', 'b2-anim-border-flow')}
                aria-label="Copy Prismatic Border Flow class"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9AA9C4] transition-colors hover:border-[#6CE8FF]/50 hover:text-white"
              >
                {copiedId === 'a2' ? (
                  <Check className="h-4 w-4 text-[#6CE8FF]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="relative my-5 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#03050B] px-5">
              <div
                className="b2-glass-obsidian b2-anim-border-flow flex w-full flex-col justify-between rounded-2xl px-4 py-4"
                style={
                  {
                    '--b2-orbit-duration': `${(4.4 * durationScale).toFixed(2)}s`,
                    '--b2-anim-play': playState,
                  } as CSSProperties
                }
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#8FA2C2]">
                  <span>@property --b2-angle</span>
                  <span className="text-[#6CE8FF]">0 JS</span>
                </div>
                <p className="mt-3 font-display text-sm font-semibold text-white">
                  Obsidian Prism Perimeter
                </p>
              </div>
            </div>

            <code className="font-mono text-[11px] text-[#6CE8FF]">.b2-anim-border-flow</code>
          </article>

          {/* 03. Diamond Prismatic Light Sweep */}
          <article className="b2-glass-liquid b2-reactive flex flex-col justify-between p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-white">
                  03. Diamond Prism Sweep
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9AA9C4]">
                  Multi-spectral diamond sheen gliding effortlessly across crystal cards and CTAs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyClass('a3', 'b2-anim-prism-sweep')}
                aria-label="Copy Diamond Prism Sweep class"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9AA9C4] transition-colors hover:border-[#6CE8FF]/50 hover:text-white"
              >
                {copiedId === 'a3' ? (
                  <Check className="h-4 w-4 text-[#6CE8FF]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="relative my-5 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#03050B] px-5">
              <div
                className="b2-glass-crystal b2-anim-prism-sweep flex w-full flex-col justify-between rounded-2xl px-4 py-4"
                style={
                  {
                    '--b2-sweep-duration': `${(4.8 * durationScale).toFixed(2)}s`,
                    '--b2-anim-play': playState,
                  } as CSSProperties
                }
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-wider text-[#9BD8F4]">
                    CRYSTAL TIER
                  </span>
                  <Sparkles className="h-4 w-4 text-[#6CE8FF]" aria-hidden="true" />
                </div>
                <span className="mt-3 font-display text-sm font-semibold text-white">
                  Specular Refraction Glaze
                </span>
              </div>
            </div>

            <code className="font-mono text-[11px] text-[#6CE8FF]">.b2-anim-prism-sweep</code>
          </article>

          {/* 04. Dual Harmonic Optical Water Ripple */}
          <article className="b2-glass-liquid b2-reactive flex flex-col justify-between p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-white">
                  04. Optical Water Ripple
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9AA9C4]">
                  Tap anywhere in the chamber to emit dual harmonic liquid shockwaves.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyClass('a4', 'b2-anim-ripple-ring')}
                aria-label="Copy Optical Water Ripple class"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9AA9C4] transition-colors hover:border-[#6CE8FF]/50 hover:text-white"
              >
                {copiedId === 'a4' ? (
                  <Check className="h-4 w-4 text-[#6CE8FF]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <button
              type="button"
              onPointerDown={handleRippleClick}
              aria-label="Emit concentric optical water ripple"
              className="relative my-5 flex h-40 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#03050B] font-mono text-xs text-[#9AA9C4] transition-colors hover:border-[#6CE8FF]/45 focus-visible:outline-2 focus-visible:outline-[#6CE8FF]"
            >
              <span className="pointer-events-none select-none">Tap chamber to ripple</span>
              {ripples.map((r) => (
                <span key={r.id} aria-hidden="true" className="pointer-events-none">
                  <span
                    className="b2-anim-ripple-ring absolute h-20 w-20 rounded-full border border-[#6CE8FF]/80 shadow-[0_0_26px_rgba(108,232,255,0.45),inset_0_0_16px_rgba(167,139,250,0.35)]"
                    style={{
                      left: `${r.x}%`,
                      top: `${r.y}%`,
                      animationDuration: `${(1.55 * durationScale).toFixed(2)}s`,
                    }}
                  />
                  <span
                    className="b2-anim-ripple-ring absolute h-12 w-12 rounded-full border border-white/65"
                    style={{
                      left: `${r.x}%`,
                      top: `${r.y}%`,
                      animationDelay: '110ms',
                      animationDuration: `${(1.35 * durationScale).toFixed(2)}s`,
                    }}
                  />
                </span>
              ))}
            </button>

            <code className="font-mono text-[11px] text-[#6CE8FF]">.b2-anim-ripple-ring</code>
          </article>

          {/* 05. Tri-Axis 3D Gyroscopic Crystal Orbit */}
          <article className="b2-glass-liquid b2-reactive flex flex-col justify-between p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-white">
                  05. 3D Gyroscopic Orbit
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9AA9C4]">
                  Tri-axis perspective crystal rings gliding smoothly around a smoked core.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyClass('a5', 'b2-anim-gyro-a')}
                aria-label="Copy 3D Gyroscopic Orbit class"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9AA9C4] transition-colors hover:border-[#6CE8FF]/50 hover:text-white"
              >
                {copiedId === 'a5' ? (
                  <Check className="h-4 w-4 text-[#6CE8FF]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div
              className="relative my-5 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#03050B]"
              style={{ perspective: '560px' }}
            >
              <div
                aria-hidden="true"
                className="b2-anim-gyro-a absolute h-24 w-24 rounded-full border-2 border-[#6CE8FF]/70 shadow-[0_0_20px_rgba(108,232,255,0.35)]"
                style={{
                  animationDuration: `${(10 * durationScale).toFixed(2)}s`,
                  animationPlayState: playState,
                }}
              />
              <div
                aria-hidden="true"
                className="b2-anim-gyro-b absolute h-28 w-28 rounded-full border border-[#A78BFA]/65 shadow-[0_0_18px_rgba(167,139,250,0.3)]"
                style={{
                  animationDuration: `${(13.5 * durationScale).toFixed(2)}s`,
                  animationPlayState: playState,
                }}
              />
              <div
                aria-hidden="true"
                className="b2-anim-gyro-c absolute h-[74px] w-[74px] rounded-full border border-white/35"
                style={{
                  animationDuration: `${(16 * durationScale).toFixed(2)}s`,
                  animationPlayState: playState,
                }}
              />
              <div
                aria-hidden="true"
                className="h-9 w-9 rounded-full border border-white/45 bg-gradient-to-br from-white/60 via-[#6CE8FF]/40 to-[#090D1A] shadow-[0_0_28px_rgba(108,232,255,0.55)]"
              />
            </div>

            <code className="font-mono text-[11px] text-[#6CE8FF]">.b2-anim-gyro-a / -b / -c</code>
          </article>

          {/* 06. Magnetic Gravity Droplet Chamber */}
          <article className="b2-glass-liquid b2-reactive flex flex-col justify-between p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-white">
                  06. Magnetic Gravity Field
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9AA9C4]">
                  Glide your pointer or finger to pull suspended crystal droplets with soft inertia.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyClass('a6', 'b2-anim-float')}
                aria-label="Copy Magnetic Gravity Field class"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9AA9C4] transition-colors hover:border-[#6CE8FF]/50 hover:text-white"
              >
                {copiedId === 'a6' ? (
                  <Check className="h-4 w-4 text-[#6CE8FF]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div
              ref={gravityStageRef}
              data-testid="gravity-constellation-stage"
              onPointerMove={handleGravityMove}
              onPointerDown={handleGravityMove}
              onPointerLeave={() => setGravityPointer(null)}
              className="relative my-5 h-40 w-full touch-none overflow-hidden rounded-xl border border-white/10 bg-[#03050B]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: gravityPointer
                    ? `radial-gradient(170px circle at ${gravityPointer.x}px ${gravityPointer.y}px, rgba(108,232,255,0.2), transparent 72%)`
                    : 'radial-gradient(190px circle at 50% 50%, rgba(167,139,250,0.12), transparent 75%)',
                }}
              />

              {GRAVITY_NODES.map((node, index) => {
                const stageW = gravityPointer?.w ?? 300;
                const stageH = gravityPointer?.h ?? 160;
                const nodeX = (node.xPct / 100) * stageW;
                const nodeY = (node.yPct / 100) * stageH;
                const offset = computeGravityDropletOffset(
                  nodeX,
                  nodeY,
                  gravityPointer ? gravityPointer.x : null,
                  gravityPointer ? gravityPointer.y : null,
                  24,
                  140,
                );

                return (
                  <span
                    key={node.id}
                    aria-hidden="true"
                    className="b2-anim-float pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 backdrop-blur-md transition-transform duration-300"
                    style={{
                      left: `${node.xPct}%`,
                      top: `${node.yPct}%`,
                      width: `${node.size}px`,
                      height: `${node.size}px`,
                      animationDelay: `${index * 0.55}s`,
                      animationDuration: `${(5.4 * durationScale).toFixed(2)}s`,
                      animationPlayState: playState,
                      background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.7), ${node.hue} 54%, rgba(6,10,20,0.88) 100%)`,
                      boxShadow: `0 0 22px -4px ${node.hue}, inset 0 1px 1px rgba(255,255,255,0.7)`,
                      transform: `translate3d(calc(-50% + ${offset.dx}px), calc(-50% + ${offset.dy}px), 0) scale(${offset.scale})`,
                      transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                );
              })}

              <span className="pointer-events-none absolute right-2.5 bottom-2 font-mono text-[10px] text-[#8D9CB5]">
                {gravityPointer ? 'FIELD ACTIVE' : 'TOUCH / GLIDE'}
              </span>
            </div>

            <code className="font-mono text-[11px] text-[#6CE8FF]">.b2-anim-float</code>
          </article>
        </div>
      </div>
    </section>
  );
}
