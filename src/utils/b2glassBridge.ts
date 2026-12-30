import type { GlassTokens } from './glassTokens';

interface B2GlassGlobal {
  version: string;
  init: (options?: {
    tiltIntensity?: number;
    magneticStrength?: number;
    refractionScale?: number;
  }) => B2GlassGlobal;
  destroy: () => void;
  updateFilter: (scale: number) => void;
  syncMercuryIndicator: (trackEl: HTMLElement | null, activeEl: HTMLElement | null) => void;
}

declare global {
  interface Window {
    B2Glass?: B2GlassGlobal;
  }
}

export function initB2GlassEngine(refractionScale: number): void {
  if (typeof window === 'undefined') return;
  if (window.B2Glass) {
    window.B2Glass.init({
      tiltIntensity: 7,
      magneticStrength: 0.15,
      refractionScale,
    });
  }
}

export function applyGlassTokensToRoot(tokens: GlassTokens, options?: {
  specularEnabled?: boolean;
  chromaEnabled?: boolean;
}): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const specularValue = options?.specularEnabled === false ? 0 : tokens.specular;
  const chromaValue = options?.chromaEnabled === false ? 0 : tokens.chroma;

  root.style.setProperty('--b2-blur', `${tokens.blur}px`);
  root.style.setProperty('--b2-refract', String(tokens.refract));
  root.style.setProperty('--b2-specular', String(specularValue));
  root.style.setProperty('--b2-chroma', String(chromaValue));
  root.style.setProperty('--b2-bg-opacity', String(tokens.bgOpacity));
  root.style.setProperty('--b2-radius', `${tokens.radius}px`);

  if (typeof window !== 'undefined' && window.B2Glass) {
    window.B2Glass.updateFilter(tokens.refract);
  } else {
    const disp = document.getElementById('b2-refract-disp');
    const lensDisp = document.getElementById('b2-lens-disp');
    if (disp) disp.setAttribute('scale', String(tokens.refract));
    if (lensDisp) lensDisp.setAttribute('scale', String(Math.round(tokens.refract * 1.15)));
  }
}
