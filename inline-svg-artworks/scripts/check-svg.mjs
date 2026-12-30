#!/usr/bin/env node
// structural and slop checks for inline svg artworks
// usage: node check-svg.mjs <file-or-glob> [...]
import fs from 'node:fs';
import path from 'node:path';

function collect(input) {
  if (fs.existsSync(input) && fs.statSync(input).isDirectory()) {
    return fs.readdirSync(input).filter(f => f.endsWith('.svg')).map(f => path.join(input, f));
  }
  return [input];
}

const files = process.argv.slice(2).flatMap(collect);
if (!files.length) { console.error('usage: node check-svg.mjs <svg-file-or-directory>'); process.exit(2); }

let failed = 0;
const seenIds = new Map();

for (const file of files) {
  const s = fs.readFileSync(file, 'utf8');
  const errors = [];
  const warnings = [];

  const root = s.match(/<svg\b[^>]*>/i);
  if (!root) errors.push('no <svg> root element');
  else {
    if (!/viewbox="/i.test(root[0])) errors.push('root has no viewBox');
    if (!/preserveAspectRatio=/i.test(root[0])) warnings.push('root has no preserveAspectRatio');
    if (/\sid="[^"]*"/.test(root[0]) && !/aria-hidden|role=/.test(root[0]))
      warnings.push('artwork with an id has no aria-hidden or role');
  }

  // transparent canvas: no full-viewbox background
  const vb = root && root[0].match(/viewbox="0 0 ([\d.]+) ([\d.]+)"/i);
  if (vb) {
    const [w, h] = [parseFloat(vb[1]), parseFloat(vb[2])];
    const bg = new RegExp('<rect[^>]*width="' + w + '"[^>]*height="' + h + '"[^>]*fill=', 'i');
    if (bg.test(s)) errors.push('full-viewbox background rect: canvas must be transparent');
  }
  if (/<linearGradient[^>]*id="[^"]*-bg"/i.test(s))
    errors.push('background gradient def: canvas must be transparent');

  // external references and effects that hide weak drawing
  if (/<image\b|<use\b[^>]*href="https?:|url\(\s*['"]?https?:/i.test(s))
    errors.push('external reference or remote asset');
  if (s.includes('<filter')) warnings.push('contains <filter>: usually a sign of effect-driven slop');
  if (s.includes('<clipPath')) warnings.push('contains <clipPath>: check it is really needed');
  if (s.includes('<style')) warnings.push('contains <style>: keep styles in host css');

  const shapes = (s.match(/<(rect|circle|ellipse|path|polygon|polyline|line|text)\b/gi) || []).length;
  const gradients = (s.match(/<(linearGradient|radialGradient)\b/gi) || []).length;
  const glow = (s.match(/<circle\b[^>]*opacity="(?:0?\.\d+)"/gi) || []).length;
  const charts = (s.match(/<path\b[^>]*stroke=/gi) || []).length;
  const isTypography = (s.match(/<text\b/gi) || []).length >= 2;
  const minShapes = isTypography ? 6 : 20;

  if (shapes < minShapes) errors.push('only ' + shapes + ' shapes: too thin for this kind of artwork');
  if (gradients > 4) warnings.push(gradients + ' gradients: keep only metal and screen ramps');
  if (glow > shapes * 0.35) warnings.push('many low-opacity circles: possible gradient-blob slop');
  if (charts < 1 && !isTypography) warnings.push('no stroked path: cables and chart lines are missing');

  // radial gradients are almost never part of this style
  if (/<radialGradient\b/i.test(s)) errors.push('radial gradient: use a crafted scene instead of a glow');

  // unique ids, both within the file and across all checked files
  for (const m of s.matchAll(/\bid="([^"]+)"/g)) {
    const id = m[1];
    if (seenIds.has(id)) errors.push('duplicate id "' + id + '" also in ' + seenIds.get(id));
    else seenIds.set(id, file);
  }
  const urls = [...s.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]);
  for (const u of urls) if (!s.includes('id="' + u + '"')) errors.push('unresolved url(#' + u + ')');

  const name = path.basename(file);
  if (errors.length) { failed++; console.log('FAIL ' + name); errors.forEach(e => console.log('  - ' + e)); }
  else console.log('ok   ' + name + ' (' + shapes + ' shapes)');
  warnings.forEach(w => console.log('  ! ' + w));
}

console.log('\n' + (files.length - failed) + '/' + files.length + ' artworks passed');
process.exit(failed ? 1 : 0);
