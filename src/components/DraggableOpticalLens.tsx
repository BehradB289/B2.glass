import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Move, Circle, RectangleHorizontal, RotateCcw } from 'lucide-react';
import { clampLensPosition } from '../utils/glassTokens';

type LensShape = 'circle' | 'pill';

interface DraggableOpticalLensProps {
  blur: number;
  refract: number;
  chroma: number;
  specular: number;
}

export function DraggableOpticalLens({
  blur,
  refract,
  chroma,
  specular,
}: DraggableOpticalLensProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [shape, setShape] = useState<LensShape>('circle');
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 180, y: 78 });
  const [dragging, setDragging] = useState(false);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 640,
    height: 360,
  });

  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const isCompactStage = stageSize.width < 440;
  const lensWidth = shape === 'circle' ? (isCompactStage ? 132 : 168) : isCompactStage ? 186 : 236;
  const lensHeight = shape === 'circle' ? (isCompactStage ? 132 : 168) : isCompactStage ? 92 : 112;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const syncBounds = () => {
      const rect = stage.getBoundingClientRect();
      setStageSize({ width: rect.width, height: rect.height });
      setPos((prev) =>
        clampLensPosition(prev.x, prev.y, rect.width, rect.height, lensWidth, lensHeight),
      );
    };

    syncBounds();
    const observer = new ResizeObserver(syncBounds);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [lensWidth, lensHeight]);

  // Center lens gracefully when toggling between circle and pill
  const handleShapeChange = (nextShape: LensShape) => {
    setShape(nextShape);
    const nextW = nextShape === 'circle' ? (isCompactStage ? 132 : 168) : isCompactStage ? 186 : 236;
    const nextH = nextShape === 'circle' ? (isCompactStage ? 132 : 168) : isCompactStage ? 92 : 112;
    setPos((prev) => {
      const centerX = prev.x + lensWidth / 2;
      const centerY = prev.y + lensHeight / 2;
      return clampLensPosition(
        centerX - nextW / 2,
        centerY - nextH / 2,
        stageSize.width,
        stageSize.height,
        nextW,
        nextH,
      );
    });
  };

  const handleReset = () => {
    setPos(
      clampLensPosition(
        (stageSize.width - lensWidth) / 2,
        (stageSize.height - lensHeight) / 2,
        stageSize.width,
        stageSize.height,
        lensWidth,
        lensHeight,
      ),
    );
  };

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const stageRect = stage.getBoundingClientRect();
    dragOffsetRef.current = {
      dx: e.clientX - stageRect.left - pos.x,
      dy: e.clientY - stageRect.top - pos.y,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging || !stageRef.current) return;
    const stageRect = stageRef.current.getBoundingClientRect();
    const nextX = e.clientX - stageRect.left - dragOffsetRef.current.dx;
    const nextY = e.clientY - stageRect.top - dragOffsetRef.current.dy;
    setPos(clampLensPosition(nextX, nextY, stageRect.width, stageRect.height, lensWidth, lensHeight));
  };

  const handlePointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.shiftKey ? 28 : 14;
    let nx = pos.x;
    let ny = pos.y;
    if (e.key === 'ArrowRight') nx += step;
    else if (e.key === 'ArrowLeft') nx -= step;
    else if (e.key === 'ArrowDown') ny += step;
    else if (e.key === 'ArrowUp') ny -= step;
    else return;
    e.preventDefault();
    setPos(clampLensPosition(nx, ny, stageSize.width, stageSize.height, lensWidth, lensHeight));
  };

  const relCenterX = Math.round(pos.x + lensWidth / 2);
  const relCenterY = Math.round(pos.y + lensHeight / 2);
  const normX = stageSize.width > 0 ? relCenterX / stageSize.width : 0.5;
  const normY = stageSize.height > 0 ? relCenterY / stageSize.height : 0.5;
  const lensBlur = Math.max(1.5, blur * 0.18);
  const chromaOffset = (1.5 + chroma * 3.5).toFixed(1);

  return (
    <div className="b2-glass-obsidian b2-reactive overflow-hidden p-3.5 sm:p-5">
      {/* Optical Stage Toolbar (Single clean row on mobile and desktop) */}
      <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-4">
        <div className="flex min-w-0 items-center gap-1.5 text-xs text-[#98A6BE] whitespace-nowrap">
          <Move className="h-3.5 w-3.5 shrink-0 text-[#7CE8FF]" aria-hidden="true" />
          <span className="hidden sm:inline">Drag optical lens</span>
          <span className="sm:hidden">Drag lens</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden font-mono tabular-nums text-[#DCE6F5] sm:inline">
            {relCenterX}, {relCenterY}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div
            role="group"
            aria-label="Optical lens geometry"
            className="inline-flex items-center gap-0.5 rounded-lg border border-white/10 bg-black/45 p-0.5 sm:gap-1 sm:p-1"
          >
            <button
              type="button"
              onClick={() => handleShapeChange('circle')}
              aria-pressed={shape === 'circle'}
              className={`inline-flex min-h-[32px] items-center gap-1 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#7CE8FF] sm:gap-1.5 sm:px-2.5 ${
                shape === 'circle'
                  ? 'bg-white/14 text-white'
                  : 'text-[#98A6BE] hover:text-white'
              }`}
            >
              <Circle className="h-3 w-3" aria-hidden="true" />
              <span>Circular</span>
            </button>
            <button
              type="button"
              onClick={() => handleShapeChange('pill')}
              aria-pressed={shape === 'pill'}
              className={`inline-flex min-h-[32px] items-center gap-1 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#7CE8FF] sm:gap-1.5 sm:px-2.5 ${
                shape === 'pill'
                  ? 'bg-white/14 text-white'
                  : 'text-[#98A6BE] hover:text-white'
              }`}
            >
              <RectangleHorizontal className="h-3 w-3" aria-hidden="true" />
              <span>Pill</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Center optical lens"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#98A6BE] transition-colors hover:border-[#7CE8FF]/45 hover:text-white focus-visible:outline-2 focus-visible:outline-[#7CE8FF]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Interactive Refraction Stage */}
      <div
        ref={stageRef}
        data-testid="optical-lens-stage"
        className="relative h-[280px] sm:h-[370px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#04060B] select-none"
      >
        {/* Crisp optical backdrop graphic & typography designed to reveal refraction */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 640 370"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="stage-caustic-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7CE8FF" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#A88CFF" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FFC680" stopOpacity="0.24" />
            </linearGradient>
            <radialGradient id="stage-glow" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#7CE8FF" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#3B4E87" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#04060B" stopOpacity="0" />
            </radialGradient>
            <pattern id="optical-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="rgba(255,255,255,0.055)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="640" height="370" fill="url(#optical-grid)" />
          <rect width="640" height="370" fill="url(#stage-glow)" />

          {/* Sweeping spectral light ribbons */}
          <path
            d="M -20 265 C 120 140, 290 315, 440 165 C 520 85, 595 140, 665 110"
            fill="none"
            stroke="url(#stage-caustic-a)"
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M -20 265 C 120 140, 290 315, 440 165 C 520 85, 595 140, 665 110"
            fill="none"
            stroke="#E8F6FF"
            strokeWidth="2"
            opacity="0.65"
          />
          <path
            d="M -10 115 C 145 210, 325 65, 495 225 C 565 290, 610 250, 660 245"
            fill="none"
            stroke="rgba(168, 140, 255, 0.34)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Precision calibration rings */}
          <circle
            cx="320"
            cy="185"
            r="128"
            fill="none"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="320"
            cy="185"
            r="82"
            fill="none"
            stroke="rgba(124,232,255,0.18)"
            strokeWidth="1"
          />
        </svg>

        {/* Crisp typography inside the specimen stage for magnification inspection */}
        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-4 sm:p-8">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#98A6BE] sm:text-xs">
            <span className="truncate">IOR 1.52 · OBSIDIAN</span>
            <span className="shrink-0 tabular-nums">DISPERSION {(chroma * 100).toFixed(0)}%</span>
          </div>

          <div className="my-auto text-center">
            <p className="font-display text-3xl font-semibold tracking-tight text-white/95 sm:text-5xl">
              Liquid Optics
            </p>
            <p className="mt-1.5 font-mono text-[11px] tracking-wide text-[#9AC9E2] sm:mt-2 sm:text-sm">
              SVG Displacement · Specular Rim
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#8A99B4] sm:text-xs">
            <span className="tabular-nums">BLUR {blur}px</span>
            <span className="tabular-nums">SCALE {refract}</span>
            <span className="tabular-nums">SPECULAR {(specular * 100).toFixed(0)}%</span>
          </div>
        </div>

        {/* Draggable Crystal Optical Lens */}
        <button
          type="button"
          data-testid="draggable-optical-lens"
          aria-label="Draggable optical refraction lens. Use pointer drag or arrow keys to move."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className={`absolute top-0 left-0 z-20 touch-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7CE8FF] ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            width: `${lensWidth}px`,
            height: `${lensHeight}px`,
            borderRadius: shape === 'circle' ? '9999px' : '9999px',
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${dragging ? 1.035 : 1})`,
            transition: dragging
              ? 'width 240ms cubic-bezier(0.22,1,0.36,1), height 240ms cubic-bezier(0.22,1,0.36,1)'
              : 'transform 260ms cubic-bezier(0.22,1,0.36,1), width 240ms cubic-bezier(0.22,1,0.36,1), height 240ms cubic-bezier(0.22,1,0.36,1)',
            backdropFilter: `blur(${lensBlur.toFixed(1)}px) saturate(210%) contrast(1.14) brightness(1.16)`,
            WebkitBackdropFilter: `blur(${lensBlur.toFixed(1)}px) saturate(210%) contrast(1.14) brightness(1.16)`,
            background: `radial-gradient(circle at ${(30 + normX * 40).toFixed(0)}% ${(25 + normY * 35).toFixed(0)}%, rgba(255,255,255,${(0.24 * specular).toFixed(2)}) 0%, rgba(124,232,255,${(0.09 * chroma).toFixed(2)}) 42%, rgba(8,12,22,0.22) 100%)`,
            border: '1px solid rgba(255, 255, 255, 0.36)',
            boxShadow: `
              inset 0 1.5px 2px rgba(255, 255, 255, ${(0.72 * specular).toFixed(2)}),
              inset ${chromaOffset}px 0 6px rgba(124, 232, 255, ${(0.45 * chroma).toFixed(2)}),
              inset -${chromaOffset}px 0 6px rgba(255, 198, 128, ${(0.34 * chroma).toFixed(2)}),
              inset 0 -${chromaOffset}px 8px rgba(168, 140, 255, ${(0.42 * chroma).toFixed(2)}),
              0 22px 48px -12px rgba(0, 0, 0, 0.88),
              0 0 0 1px rgba(124, 232, 255, ${(0.18 * chroma).toFixed(2)})
            `,
          }}
        >
          {/* Refracted & magnified inner SVG mirror layer */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{
              filter: refract > 0 ? 'url(#b2-lens-refract)' : 'none',
            }}
          >
            <span
              className="block rounded-full border border-white/25"
              style={{
                width: '82%',
                height: '74%',
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.24) 0%, transparent 45%, rgba(124,232,255,0.14) 100%)',
              }}
            />
          </span>

          {/* Crisp specular crescent highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-4 right-4 h-4 rounded-full"
            style={{
              background: `linear-gradient(180deg, rgba(255,255,255,${(0.55 * specular).toFixed(2)}) 0%, rgba(255,255,255,0) 100%)`,
            }}
          />

          {/* Subtle center optical crosshair */}
          <span
            aria-hidden="true"
            className="pointer-events-none relative z-10 inline-flex items-center justify-center rounded-full border border-white/25 bg-black/35 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-white/90"
          >
            {shape === 'circle' ? '1.25× LENS' : 'PRISM BAR'}
          </span>
        </button>
      </div>
    </div>
  );
}
