import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_GLASS_TOKENS,
  GLASS_PRESETS,
  clampGlassTokens,
  serializeCssTokens,
  applyTokensToCssText,
  computeDockItemScale,
  computeGravityDropletOffset,
  clampLensPosition,
  computeMercuryIndicatorRect,
  validateObsidianInput,
} from './glassTokens';

test('clampGlassTokens enforces safe optical bounds and defaults', () => {
  const clamped = clampGlassTokens({
    blur: 999,
    refract: -10,
    specular: 1.5,
    chroma: -0.4,
    bgOpacity: 0.02,
    radius: 100,
  });

  assert.equal(clamped.blur, 40);
  assert.equal(clamped.refract, 0);
  assert.equal(clamped.specular, 1);
  assert.equal(clamped.chroma, 0);
  assert.equal(clamped.bgOpacity, 0.15);
  assert.equal(clamped.radius, 32);
});

test('serializeCssTokens outputs valid :root custom properties', () => {
  const css = serializeCssTokens(DEFAULT_GLASS_TOKENS);
  assert.match(css, /--b2-blur: 24px;/);
  assert.match(css, /--b2-refract: 20;/);
  assert.match(css, /--b2-specular: 0\.82;/);
  assert.match(css, /--b2-chroma: 0\.78;/);
  assert.match(css, /--b2-bg-opacity: 0\.42;/);
  assert.match(css, /--b2-radius: 22px;/);
});

test('applyTokensToCssText rewrites token definitions inside full b2glass.css', () => {
  const sample = `:root {\n  --b2-blur: 24px;\n  --b2-refract: 20;\n  --b2-specular: 0.82;\n  --b2-chroma: 0.78;\n  --b2-bg-opacity: 0.42;\n  --b2-radius: 22px;\n}`;
  const mercury = GLASS_PRESETS.find((p) => p.id === 'mercury')!.tokens;
  const updated = applyTokensToCssText(sample, mercury);
  assert.match(updated, /--b2-blur: 28px;/);
  assert.match(updated, /--b2-refract: 30;/);
  assert.match(updated, /--b2-radius: 26px;/);
});

test('computeDockItemScale peaks at pointer center and decays smoothly with distance', () => {
  const direct = computeDockItemScale(200, 200);
  const adjacent = computeDockItemScale(255, 200);
  const far = computeDockItemScale(600, 200);
  const idle = computeDockItemScale(200, null);

  assert.equal(direct.scale, 1.38);
  assert.ok(adjacent.scale > 1.05 && adjacent.scale < direct.scale);
  assert.equal(far.scale, 1);
  assert.equal(idle.scale, 1);
  assert.ok(direct.liftY < adjacent.liftY && adjacent.liftY < 0);
});

test('computeGravityDropletOffset pulls nearby droplets smoothly toward pointer and ignores distant ones', () => {
  const near = computeGravityDropletOffset(100, 100, 130, 100);
  const far = computeGravityDropletOffset(100, 100, 400, 400);
  const idle = computeGravityDropletOffset(100, 100, null, null);

  assert.ok(near.dx > 0 && near.dy === 0);
  assert.ok(near.scale > 1.1);
  assert.deepEqual(far, { dx: 0, dy: 0, scale: 1 });
  assert.deepEqual(idle, { dx: 0, dy: 0, scale: 1 });
});

test('clampLensPosition keeps optical lens inside stage viewport', () => {
  assert.deepEqual(clampLensPosition(-40, 500, 600, 320, 160, 160), { x: 0, y: 160 });
  assert.deepEqual(clampLensPosition(120, 80, 600, 320, 160, 160), { x: 120, y: 80 });
});

test('computeMercuryIndicatorRect calculates exact relative offset', () => {
  assert.deepEqual(computeMercuryIndicatorRect(100, 212.4, 96.2), { x: 112.4, width: 96.2 });
});

test('validateObsidianInput rejects empty or malformed emails and accepts valid strings', () => {
  assert.equal(validateObsidianInput('').valid, false);
  assert.equal(validateObsidianInput('ab').valid, false);
  assert.equal(validateObsidianInput('invalid@domain').valid, false);
  assert.equal(validateObsidianInput('optics@b2glass.dev').valid, true);
  assert.equal(validateObsidianInput('--b2-blur: 24px').valid, true);
});
