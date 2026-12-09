const RAMP_STEPS = 5;
const OUTLINE_BAND = 0.12;
const OUTLINE_DARKEN = 0.45;
const RANGE_LOW = 0.05;
const RANGE_HIGH = 0.95;
const SHADOW_TINT = [36, 32, 64];
const HIGHLIGHT_TINT = [255, 246, 224];
const ORE_MASK_DISTANCE = 60;
const ORE_MIN_SATURATION = 0.15;

function mixColors(from, to, t) {
  return [0, 1, 2].map(i => from[i] + (to[i] - from[i]) * t);
}

function rgbLuminance(rgb) {
  return 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
}

function pixelRgb(pixel) {
  return [(pixel >> 16) & 255, (pixel >> 8) & 255, pixel & 255];
}

function pixelLuminance(pixel) {
  return rgbLuminance(pixelRgb(pixel));
}

function pixelSaturation(pixel) {
  const rgb = pixelRgb(pixel);
  const max = Math.max(rgb[0], rgb[1], rgb[2]);
  const min = Math.min(rgb[0], rgb[1], rgb[2]);
  return max === 0 ? 0 : (max - min) / max;
}

function isOpaque(pixel) {
  return ((pixel >>> 24) & 255) !== 0;
}

function withRgb(pixel, rgb) {
  return (pixel & 0xff000000) | (rgb[0] << 16) | (rgb[1] << 8) | rgb[2];
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function percentile(sorted, fraction) {
  return sorted[Math.min(sorted.length - 1, Math.floor(fraction * (sorted.length - 1)))];
}

function paletteFromBase(base) {
  return [
    mixColors(
      base.map(c => c * 0.5),
      SHADOW_TINT,
      0.2
    ),
    base,
    mixColors(base, HIGHLIGHT_TINT, 0.45)
  ];
}

function ramp(stops, t) {
  const stepped = Math.round(clamp01(t) * (RAMP_STEPS - 1)) / (RAMP_STEPS - 1);
  return stepped < 0.5
    ? mixColors(stops[0], stops[1], stepped * 2)
    : mixColors(stops[1], stops[2], (stepped - 0.5) * 2);
}

function recolorPixels(pixels, include, stops) {
  const values = [];
  for (let i = 0; i < pixels.length; i++) {
    if (include[i]) values.push(pixelLuminance(pixels[i]));
  }
  if (values.length === 0) return;
  values.sort((a, b) => a - b);

  const darkest = values[0];
  const outlineCut = darkest + (values[values.length - 1] - darkest) * OUTLINE_BAND;
  const body = values.filter(value => value > outlineCut);
  const low = body.length ? percentile(body, RANGE_LOW) : darkest;
  const high = body.length ? percentile(body, RANGE_HIGH) : outlineCut;
  const span = high - low || 1;
  const outline = stops[0].map(c => Math.round(c * OUTLINE_DARKEN));

  for (let i = 0; i < pixels.length; i++) {
    if (!include[i]) continue;
    let luminance = pixelLuminance(pixels[i]);
    pixels[i] = withRgb(
      pixels[i],
      luminance <= outlineCut ? outline : ramp(stops, (luminance - low) / span).map(Math.round)
    );
  }
}

function recolorTexture(event, source, stops) {
  const result = event.loadTexture(source).copy();
  const pixels = result.pixels;
  const include = [];
  for (let i = 0; i < pixels.length; i++) include[i] = isOpaque(pixels[i]);
  recolorPixels(pixels, include, stops);
  return result;
}

function colorDistance(a, b) {
  return (
    Math.abs(((a >> 16) & 255) - ((b >> 16) & 255)) +
    Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) +
    Math.abs((a & 255) - (b & 255))
  );
}

function recolorOreTexture(event, oreSource, hostSource, stops) {
  const result = event.loadTexture(oreSource).copy();
  const host = event.loadTexture(hostSource).pixels;
  const pixels = result.pixels;

  let hostLow = Infinity;
  let hostHigh = -Infinity;
  for (let i = 0; i < host.length; i++) {
    hostLow = Math.min(hostLow, pixelLuminance(host[i]));
    hostHigh = Math.max(hostHigh, pixelLuminance(host[i]));
  }

  const include = [];
  for (let i = 0; i < pixels.length; i++) {
    let luminance = pixelLuminance(pixels[i]);
    let unlikeHost = pixelSaturation(pixels[i]) >= ORE_MIN_SATURATION || luminance < hostLow || luminance > hostHigh;
    include[i] = colorDistance(pixels[i], host[i]) > ORE_MASK_DISTANCE && unlikeHost;
  }

  recolorPixels(pixels, include, stops);
  for (let i = 0; i < pixels.length; i++) {
    if (!include[i]) pixels[i] = host[i];
  }
  return result;
}

function hexToRgb(hex) {
  const value = parseInt(hex.replace('#', ''), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}
