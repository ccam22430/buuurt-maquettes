/* Replace RGB on the six original letter masks. Alpha and all other pixels are preserved. */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [source, target] = process.argv.slice(2);
if (!source || !target) throw new Error('Usage: node produire-logo-dark.mjs source.png destination.png');

const originalHash = '5e95d603d5833674b073ce2ecd62e1edb2e7e564f733d6e2f12e1d6b91d60c74';
if (createHash('sha256').update(readFileSync(source)).digest('hex') !== originalHash) {
  throw new Error('The input PNG does not match the official BUUURT logo.');
}

const width = 1774;
const height = 887;
function magick(args, input) {
  const result = spawnSync('magick', args, { input, maxBuffer: width * height * 8 });
  if (result.status !== 0) throw new Error(result.stderr?.toString() || String(result.error));
  return result.stdout;
}

const rgba = magick([source, '-depth', '8', 'rgba:-']);
if (rgba.length !== width * height * 4) throw new Error('Unexpected image dimensions.');

const anchors = [[140,770], [416,715], [638,688], [858,667], [1081,569], [1330,462]];
const expectedAreas = [59854, 42671, 41115, 39464, 38824, 26414];
const pixels = new Uint8Array(width * height);
const dark = offset => Math.max(rgba[offset], rgba[offset + 1], rgba[offset + 2]) < 90;

function growLetter([x,y]) {
  const start = y * width + x;
  const queue = [start];
  pixels[start] = 1;
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const pixel = queue[cursor];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const adjacent = pixel + dy * width + dx;
        const offset = adjacent * 4;
        if (pixels[adjacent] || rgba[offset + 3] <= 20 || !dark(offset)) continue;
        pixels[adjacent] = 1;
        queue.push(adjacent);
      }
    }
  }
  return queue;
}
const glyphs = anchors.map(growLetter);
if (glyphs.some((glyph, index) => glyph.length !== expectedAreas[index])) {
  throw new Error('The six letter masks no longer match their verified source areas.');
}

// The slightly transparent edge pixels have the same silhouette as the source letters.
for (const glyph of glyphs) {
  for (const pixel of glyph) {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        if (dx * dx + dy * dy > 4) continue;
        const edge = pixel + dy * width + dx;
        const offset = edge * 4;
        const alpha = rgba[offset + 3];
        if (!pixels[edge] && alpha > 0 && alpha <= 20 && dark(offset)) pixels[edge] = 1;
      }
    }
  }
}

for (const [pixel, selected] of pixels.entries()) {
  if (selected) rgba.fill(255, pixel * 4, pixel * 4 + 3);
}
const temporary = mkdtempSync(join(tmpdir(), 'buuurt-dark-'));
try {
  const raw = join(temporary, 'pixels.rgba');
  writeFileSync(raw, rgba);
  magick(['-size', `${width}x${height}`, '-depth', '8', `rgba:${raw}`, `PNG32:${target}`]);
} finally {
  rmSync(temporary, { recursive: true });
}
