export interface GlassTokens {
  blur: number; // px: 0..40
  refract: number; // SVG displacement scale: 0..45
  specular: number; // 0..1
  chroma: number; // 0..1
  bgOpacity: number; // 0.15..0.85
  radius: number; // px: 6..32
}

export type GlassPresetId = 'obsidian' | 'mercury' | 'crystal' | 'void';

export interface GlassPreset {
  id: GlassPresetId;
  label: string;
  summary: string;
  tokens: GlassTokens;
}

export const DEFAULT_GLASS_TOKENS: GlassTokens = {
  blur: 24,
  refract: 20,
  specular: 0.82,
  chroma: 0.78,
  bgOpacity: 0.42,
  radius: 22,
};

export const GLASS_PRESETS: readonly GlassPreset[] = [
  {
    id: 'obsidian',
    label: 'Obsidian Default',
    summary: 'Balanced dark smoked crystal with vivid prismatic rim.',
    tokens: { ...DEFAULT_GLASS_TOKENS },
  },
  {
    id: 'mercury',
    label: 'Liquid Mercury',
    summary: 'High specular sheen, deeper refraction, fluid curvature.',
    tokens: {
      blur: 28,
      refract: 30,
      specular: 0.96,
      chroma: 0.9,
      bgOpacity: 0.36,
      radius: 26,
    },
  },
  {
    id: 'crystal',
    label: 'Frosted Crystal',
    summary: 'Translucent architectural clarity with subtle dispersion.',
    tokens: {
      blur: 16,
      refract: 14,
      specular: 0.86,
      chroma: 0.62,
      bgOpacity: 0.25,
      radius: 18,
    },
  },
  {
    id: 'void',
    label: 'Raw Void',
    summary: 'Dense monolith obsidian with restrained hairline highlights.',
    tokens: {
      blur: 32,
      refract: 8,
      specular: 0.44,
      chroma: 0.3,
      bgOpacity: 0.72,
      radius: 12,
    },
  },
] as const;

export const TOKEN_LIMITS = {
  blur: { min: 0, max: 40 },
  refract: { min: 0, max: 45 },
  specular: { min: 0, max: 1 },
  chroma: { min: 0, max: 1 },
  bgOpacity: { min: 0.15, max: 0.85 },
  radius: { min: 6, max: 32 },
} as const;

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function clampGlassTokens(input: Partial<GlassTokens>): GlassTokens {
  return {
    blur: Math.round(clamp(input.blur ?? DEFAULT_GLASS_TOKENS.blur, TOKEN_LIMITS.blur.min, TOKEN_LIMITS.blur.max)),
    refract: Math.round(
      clamp(input.refract ?? DEFAULT_GLASS_TOKENS.refract, TOKEN_LIMITS.refract.min, TOKEN_LIMITS.refract.max),
    ),
    specular: Number(
      clamp(input.specular ?? DEFAULT_GLASS_TOKENS.specular, TOKEN_LIMITS.specular.min, TOKEN_LIMITS.specular.max).toFixed(2),
    ),
    chroma: Number(
      clamp(input.chroma ?? DEFAULT_GLASS_TOKENS.chroma, TOKEN_LIMITS.chroma.min, TOKEN_LIMITS.chroma.max).toFixed(2),
    ),
    bgOpacity: Number(
      clamp(input.bgOpacity ?? DEFAULT_GLASS_TOKENS.bgOpacity, TOKEN_LIMITS.bgOpacity.min, TOKEN_LIMITS.bgOpacity.max).toFixed(2),
    ),
    radius: Math.round(
      clamp(input.radius ?? DEFAULT_GLASS_TOKENS.radius, TOKEN_LIMITS.radius.min, TOKEN_LIMITS.radius.max),
    ),
  };
}

export function serializeCssTokens(tokens: GlassTokens): string {
  const safe = clampGlassTokens(tokens);
  return [
    ':root {',
    `  --b2-blur: ${safe.blur}px;`,
    `  --b2-refract: ${safe.refract};`,
    `  --b2-specular: ${safe.specular};`,
    `  --b2-chroma: ${safe.chroma};`,
    `  --b2-bg-opacity: ${safe.bgOpacity};`,
    `  --b2-radius: ${safe.radius}px;`,
    '  --b2-spring: cubic-bezier(0.22, 1, 0.36, 1);',
    '}',
  ].join('\n');
}

export function applyTokensToCssText(cssSource: string, tokens: GlassTokens): string {
  const safe = clampGlassTokens(tokens);
  return cssSource
    .replace(/--b2-blur:\s*[^;]+;/, `--b2-blur: ${safe.blur}px;`)
    .replace(/--b2-refract:\s*[^;]+;/, `--b2-refract: ${safe.refract};`)
    .replace(/--b2-specular:\s*[^;]+;/, `--b2-specular: ${safe.specular};`)
    .replace(/--b2-chroma:\s*[^;]+;/, `--b2-chroma: ${safe.chroma};`)
    .replace(/--b2-bg-opacity:\s*[^;]+;/, `--b2-bg-opacity: ${safe.bgOpacity};`)
    .replace(/--b2-radius:\s*[^;]+;/, `--b2-radius: ${safe.radius}px;`);
}

/**
 * Computes macOS / visionOS Gaussian magnification scale for a dock item.
 */
export function computeDockItemScale(
  itemCenterX: number,
  pointerX: number | null,
  maxScale = 1.38,
  influenceRadius = 110,
): { scale: number; liftY: number } {
  if (pointerX === null || !Number.isFinite(pointerX) || influenceRadius <= 0) {
    return { scale: 1, liftY: 0 };
  }
  const distance = Math.abs(itemCenterX - pointerX);
  if (distance >= influenceRadius * 2.2) {
    return { scale: 1, liftY: 0 };
  }
  const sigma = influenceRadius * 0.55;
  const influence = Math.exp(-(distance * distance) / (2 * sigma * sigma));
  const scale = Number((1 + (maxScale - 1) * influence).toFixed(3));
  const liftY = Number((-12 * influence).toFixed(2));
  return { scale, liftY };
}

/**
 * Computes smooth magnetic gravity pull for micro-droplets inside an optical field.
 */
export function computeGravityDropletOffset(
  baseX: number,
  baseY: number,
  pointerX: number | null,
  pointerY: number | null,
  maxPull = 22,
  radius = 120,
): { dx: number; dy: number; scale: number } {
  if (pointerX === null || pointerY === null || radius <= 0) {
    return { dx: 0, dy: 0, scale: 1 };
  }
  const vx = pointerX - baseX;
  const vy = pointerY - baseY;
  const dist = Math.hypot(vx, vy);
  if (dist < 0.001 || dist >= radius) {
    return { dx: 0, dy: 0, scale: 1 };
  }
  const strength = Math.pow(1 - dist / radius, 1.6);
  const pull = Math.min(maxPull, dist * 0.45) * strength;
  return {
    dx: Number(((vx / dist) * pull).toFixed(2)),
    dy: Number(((vy / dist) * pull).toFixed(2)),
    scale: Number((1 + 0.34 * strength).toFixed(3)),
  };
}

/**
 * Clamps draggable optical lens coordinates within the stage bounds.
 */
export function clampLensPosition(
  x: number,
  y: number,
  stageWidth: number,
  stageHeight: number,
  lensWidth: number,
  lensHeight: number,
): { x: number; y: number } {
  const maxX = Math.max(0, stageWidth - lensWidth);
  const maxY = Math.max(0, stageHeight - lensHeight);
  return {
    x: Number(clamp(x, 0, maxX).toFixed(1)),
    y: Number(clamp(y, 0, maxY).toFixed(1)),
  };
}

/**
 * Computes mercury sliding tab indicator geometry relative to its track.
 */
export function computeMercuryIndicatorRect(
  trackLeft: number,
  activeLeft: number,
  activeWidth: number,
): { x: number; width: number } {
  const x = Math.max(0, activeLeft - trackLeft);
  const width = Math.max(0, activeWidth);
  return {
    x: Number(x.toFixed(1)),
    width: Number(width.toFixed(1)),
  };
}

export interface InputValidationResult {
  valid: boolean;
  error: string | null;
}

export function validateObsidianInput(value: string): InputValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter a valid email or CSS token handle to test.' };
  }
  if (trimmed.length < 3) {
    return { valid: false, error: 'Input must be at least 3 characters long.' };
  }
  if (trimmed.includes('@')) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(trimmed)) {
      return { valid: false, error: 'Please enter a valid email address format.' };
    }
  }
  return { valid: true, error: null };
}
