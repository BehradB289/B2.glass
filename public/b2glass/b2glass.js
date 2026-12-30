/**
 * b2glass.js — Lightweight Vanilla JS Optical Physics & Smoothed Light-Tracking Engine
 * Version: 2.0.0 | License: MIT | Zero Dependencies
 *
 * Features:
 * - Injects hidden SVG optical displacement & specular lighting filter
 * - Smooth exponential spring-damped pointer interpolation for ultra-silky rim light (--mx, --my)
 * - Damped 3D magnetic tilt (.b2-tilt) and magnetic cursor pull (.b2-magnetic)
 * - Mercury-like sliding active indicators (.b2-mercury-track)
 */
(function (global) {
  'use strict';

  const FILTER_CONTAINER_ID = 'b2glass-svg-defs';
  const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

  let isInitialized = false;
  let rafId = null;
  let targetX = -9999;
  let targetY = -9999;
  let smoothX = -9999;
  let smoothY = -9999;
  let hasPointer = false;
  let tiltIntensity = 7;
  let magneticStrength = 0.16;

  function prefersReducedMotion() {
    return (
      typeof global.matchMedia === 'function' &&
      global.matchMedia(REDUCED_MOTION_QUERY).matches
    );
  }

  function injectOpticalFilter(refractionScale) {
    if (typeof document === 'undefined') return null;
    const scale = typeof refractionScale === 'number' ? refractionScale : 20;
    let existing = document.getElementById(FILTER_CONTAINER_ID);
    if (existing) {
      updateFilterScale(scale);
      return existing;
    }

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('id', FILTER_CONTAINER_ID);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.style.cssText =
      'position:fixed;width:0;height:0;pointer-events:none;opacity:0;overflow:hidden;';

    svg.innerHTML = [
      '<defs>',
      '  <filter id="b2-optical-refract" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">',
      '    <feTurbulence type="fractalNoise" baseFrequency="0.012 0.016" numOctaves="2" seed="7" result="noise" />',
      '    <feGaussianBlur in="noise" stdDeviation="2.5" result="softNoise" />',
      '    <feDisplacementMap id="b2-refract-disp" in="SourceGraphic" in2="softNoise" scale="' + scale + '" xChannelSelector="R" yChannelSelector="G" result="displaced" />',
      '    <feSpecularLighting in="softNoise" surfaceScale="3.2" specularConstant="0.65" specularExponent="26" lighting-color="#bfefff" result="spec">',
      '      <fePointLight x="180" y="90" z="220" />',
      '    </feSpecularLighting>',
      '    <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip" />',
      '    <feBlend in="displaced" in2="specClip" mode="screen" />',
      '  </filter>',
      '  <filter id="b2-lens-refract" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">',
      '    <feTurbulence type="fractalNoise" baseFrequency="0.014 0.014" numOctaves="2" seed="11" result="lensNoise" />',
      '    <feDisplacementMap id="b2-lens-disp" in="SourceGraphic" in2="lensNoise" scale="' + Math.round(scale * 1.15) + '" xChannelSelector="R" yChannelSelector="B" />',
      '  </filter>',
      '</defs>',
    ].join('\n');

    document.body.appendChild(svg);
    return svg;
  }

  function updateFilterScale(scale) {
    if (typeof document === 'undefined') return;
    const clamped = Math.max(0, Math.min(60, Number(scale) || 0));
    const disp = document.getElementById('b2-refract-disp');
    const lensDisp = document.getElementById('b2-lens-disp');
    if (disp) disp.setAttribute('scale', String(clamped));
    if (lensDisp) lensDisp.setAttribute('scale', String(Math.round(clamped * 1.15)));
  }

  function tickPhysics() {
    rafId = null;
    if (!hasPointer) return;

    // Exponential damping gives liquid-silk inertia without layout thrash
    const lerp = 0.16;
    if (smoothX < -5000) {
      smoothX = targetX;
      smoothY = targetY;
    } else {
      smoothX += (targetX - smoothX) * lerp;
      smoothY += (targetY - smoothY) * lerp;
    }

    const dxRemain = Math.abs(targetX - smoothX);
    const dyRemain = Math.abs(targetY - smoothY);

    const reduced = prefersReducedMotion();
    const isCoarsePointer =
      typeof global.matchMedia === 'function' &&
      global.matchMedia('(pointer: coarse)').matches;
    const reactives = document.querySelectorAll('.b2-reactive, .b2-tilt, .b2-magnetic');

    for (let i = 0; i < reactives.length; i++) {
      const el = reactives[i];
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const relX = smoothX - rect.left;
      const relY = smoothY - rect.top;

      const margin = 260;
      const isNear =
        relX >= -margin &&
        relX <= rect.width + margin &&
        relY >= -margin &&
        relY <= rect.height + margin;

      if (el.classList.contains('b2-reactive') && isNear) {
        el.style.setProperty('--mx', relX.toFixed(1) + 'px');
        el.style.setProperty('--my', relY.toFixed(1) + 'px');
      }

      if (reduced || isCoarsePointer) continue;

      const isInside =
        relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height;

      if (el.classList.contains('b2-tilt')) {
        if (isInside) {
          const nx = (relX / rect.width - 0.5) * 2;
          const ny = (relY / rect.height - 0.5) * 2;
          el.style.setProperty('--b2-tilt-x', (-ny * tiltIntensity).toFixed(2) + 'deg');
          el.style.setProperty('--b2-tilt-y', (nx * tiltIntensity).toFixed(2) + 'deg');
        } else {
          el.style.setProperty('--b2-tilt-x', '0deg');
          el.style.setProperty('--b2-tilt-y', '0deg');
        }
      }

      if (el.classList.contains('b2-magnetic')) {
        if (isInside) {
          const dx = (relX - rect.width / 2) * magneticStrength;
          const dy = (relY - rect.height / 2) * magneticStrength;
          el.style.setProperty('--b2-mag-x', dx.toFixed(1) + 'px');
          el.style.setProperty('--b2-mag-y', dy.toFixed(1) + 'px');
        } else {
          el.style.setProperty('--b2-mag-x', '0px');
          el.style.setProperty('--b2-mag-y', '0px');
        }
      }
    }

    // Continue smoothing only until settled within 0.35px (zero idle CPU cost!)
    if (dxRemain > 0.35 || dyRemain > 0.35) {
      rafId = global.requestAnimationFrame(tickPhysics);
    }
  }

  function handlePointerMove(event) {
    if (event.touches && event.touches.length > 0) {
      targetX = event.touches[0].clientX;
      targetY = event.touches[0].clientY;
    } else {
      targetX = event.clientX;
      targetY = event.clientY;
    }
    hasPointer = true;
    if (!rafId) {
      rafId = global.requestAnimationFrame(tickPhysics);
    }
  }

  function handlePointerLeave() {
    hasPointer = false;
    const els = document.querySelectorAll('.b2-tilt, .b2-magnetic');
    for (let i = 0; i < els.length; i++) {
      els[i].style.setProperty('--b2-tilt-x', '0deg');
      els[i].style.setProperty('--b2-tilt-y', '0deg');
      els[i].style.setProperty('--b2-mag-x', '0px');
      els[i].style.setProperty('--b2-mag-y', '0px');
    }
  }

  function syncMercuryIndicator(trackEl, activeEl) {
    if (!trackEl || !activeEl) return;
    const indicator = trackEl.querySelector('.b2-tab-indicator');
    if (!indicator) return;
    const trackRect = trackEl.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const offsetX = activeRect.left - trackRect.left;
    indicator.style.width = activeRect.width.toFixed(1) + 'px';
    indicator.style.transform = 'translate3d(' + offsetX.toFixed(1) + 'px, 0, 0)';
  }

  function init(options) {
    const opts = options || {};
    if (typeof opts.tiltIntensity === 'number') tiltIntensity = opts.tiltIntensity;
    if (typeof opts.magneticStrength === 'number') magneticStrength = opts.magneticStrength;

    injectOpticalFilter(typeof opts.refractionScale === 'number' ? opts.refractionScale : 20);

    if (isInitialized || typeof global.addEventListener !== 'function') {
      return B2Glass;
    }
    isInitialized = true;

    global.addEventListener('pointermove', handlePointerMove, { passive: true });
    global.addEventListener('touchmove', handlePointerMove, { passive: true });
    global.addEventListener('touchend', handlePointerLeave, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });

    return B2Glass;
  }

  function destroy() {
    if (!isInitialized) return;
    isInitialized = false;
    global.removeEventListener('pointermove', handlePointerMove);
    global.removeEventListener('touchmove', handlePointerMove);
    global.removeEventListener('touchend', handlePointerLeave);
    document.removeEventListener('mouseleave', handlePointerLeave);
    if (rafId) {
      global.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  const B2Glass = {
    version: '2.0.0',
    init: init,
    destroy: destroy,
    updateFilter: updateFilterScale,
    syncMercuryIndicator: syncMercuryIndicator,
  };

  global.B2Glass = B2Glass;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = B2Glass;
  }
})(typeof window !== 'undefined' ? window : globalThis);
