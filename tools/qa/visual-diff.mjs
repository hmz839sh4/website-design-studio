#!/usr/bin/env node
// Pixel comparison of two PNG files, for design-versus-build checks and before-and-after checks.
//   node tools/qa/visual-diff.mjs --actual <png> --expected <png> --out <diff.png> [--threshold 0.1] [--max-diff-percent <n>]
// Prints a JSON summary. The diff image marks changed pixels. When the two images differ in size they are
// compared on a shared canvas anchored top left, so the size difference shows up as changed area.
// Exit code 0 by default; with --max-diff-percent, exit code 1 when the difference is larger.
// A pixel diff measures change, not quality: export and screenshot at the same width and scale, and read the diff image.
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { UsageError, cli, log, parseArgs } from './lib/common.mjs';

function readPng(file, label) {
  if (!file || file === true) throw new UsageError(`Missing --${label} <png>`);
  const full = path.resolve(String(file));
  if (!fs.existsSync(full)) throw new UsageError(`File not found: ${file}`);
  try { return PNG.sync.read(fs.readFileSync(full)); } catch (err) { throw new UsageError(`Not a readable PNG: ${file} (${err.message})`); }
}

function onCanvas(png, width, height) {
  if (png.width === width && png.height === height) return png.data;
  const canvas = new PNG({ width, height });           // transparent black where the image does not reach
  PNG.bitblt(png, canvas, 0, 0, png.width, png.height, 0, 0);
  return canvas.data;
}

cli(async () => {
  const args = parseArgs(process.argv.slice(2));
  const actual = readPng(args.actual, 'actual');
  const expected = readPng(args.expected, 'expected');
  if (!args.out || args.out === true) throw new UsageError('Missing --out <diff.png>');
  const threshold = args.threshold !== undefined && args.threshold !== true ? Number(args.threshold) : 0.1;
  if (Number.isNaN(threshold) || threshold < 0 || threshold > 1) throw new UsageError('--threshold must be between 0 and 1');
  const width = Math.max(actual.width, expected.width);
  const height = Math.max(actual.height, expected.height);
  const diff = new PNG({ width, height });
  const diffPixels = pixelmatch(onCanvas(actual, width, height), onCanvas(expected, width, height), diff.data, width, height, { threshold });
  const outFile = path.resolve(String(args.out));
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, PNG.sync.write(diff));
  const total = width * height;
  const summary = {
    actual: { file: String(args.actual), width: actual.width, height: actual.height },
    expected: { file: String(args.expected), width: expected.width, height: expected.height },
    sizeMatch: actual.width === expected.width && actual.height === expected.height,
    threshold, diffPixels, totalPixels: total,
    diffPercent: Number(((diffPixels / total) * 100).toFixed(3)),
    diffImage: outFile,
  };
  log(JSON.stringify(summary, null, 2));
  if (args['max-diff-percent'] !== undefined && args['max-diff-percent'] !== true) {
    const max = Number(args['max-diff-percent']);
    if (Number.isNaN(max)) throw new UsageError('--max-diff-percent must be a number');
    return summary.diffPercent > max ? 1 : 0;
  }
  return 0;
});
