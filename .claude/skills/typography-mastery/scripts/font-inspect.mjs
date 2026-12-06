#!/usr/bin/env node
// font-inspect.mjs  (typography-mastery skill)
// Reads a font file locally and reports what the type spec needs: names and licence strings,
// variable axes, OpenType features, vertical metrics, glyph coverage, and fallback metric
// overrides for @font-face. Nothing is uploaded anywhere. Node only, no dependencies.
// Run from the studio root. Formats: .ttf, .otf, .woff, .woff2 (single fonts, not collections).
//
//   node .claude/skills/typography-mastery/scripts/font-inspect.mjs <font-file>
//   node .claude/skills/typography-mastery/scripts/font-inspect.mjs <font-file> --text "Zażółć gęślą jaźń"
//   node .claude/skills/typography-mastery/scripts/font-inspect.mjs <font-file> --text-file copy.txt --fallback arial
//
//   --text / --text-file   characters the project must render: lists any the font lacks, and weights
//                          the average character width used for size-adjust by this real copy
//   --fallback <name|path> arial, times, georgia, courier, or a path to a font file. Prints the
//                          size-adjust, ascent-override, descent-override and line-gap-override values
//
// Limits: widths are read from the default instance of a variable font and ignore kerning, so treat
// the overrides as a first value and confirm them in the browser (see the skill, Method step 9).
// The embedding bits are a hint from the file, never a licence: read the EULA.

import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';

const WOFF2_TAGS = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep', 'CFF ', 'VORG', 'EBDT', 'EBLC', 'gasp', 'hdmx', 'kern', 'LTSH', 'PCLT', 'VDMX', 'vhea', 'vmtx', 'BASE', 'GDEF', 'GPOS', 'GSUB', 'EBSC', 'JSTF', 'MATH', 'CBDT', 'CBLC', 'COLR', 'CPAL', 'SVG ', 'sbix', 'acnt', 'avar', 'bdat', 'bloc', 'bsln', 'cvar', 'fdsc', 'feat', 'fmtx', 'fvar', 'gvar', 'hsty', 'just', 'lcar', 'mort', 'morx', 'opbd', 'prop', 'trak', 'Zapf', 'Silf', 'Glat', 'Gloc', 'Feat', 'Sill'];

// ---------- containers ----------

function readTables(buf) {
  const sig = buf.toString('latin1', 0, 4);
  if (sig === 'ttcf') throw new Error('Font collections (.ttc) are not supported: extract a single font first.');
  if (sig === 'wOF2') return readWoff2(buf);
  if (sig === 'wOFF') return readWoff(buf);
  const numTables = buf.readUInt16BE(4);
  const tables = {};
  for (let i = 0; i < numTables; i++) {
    const o = 12 + i * 16;
    const tag = buf.toString('latin1', o, o + 4);
    tables[tag] = buf.subarray(buf.readUInt32BE(o + 8), buf.readUInt32BE(o + 8) + buf.readUInt32BE(o + 12));
  }
  return { tables, container: sig === 'OTTO' ? 'OpenType (CFF outlines)' : 'TrueType outlines', hmtxTransformed: false };
}

function readWoff(buf) {
  const flavor = buf.toString('latin1', 4, 8);
  const numTables = buf.readUInt16BE(12);
  const tables = {};
  for (let i = 0; i < numTables; i++) {
    const o = 44 + i * 20;
    const tag = buf.toString('latin1', o, o + 4);
    const offset = buf.readUInt32BE(o + 4);
    const compLength = buf.readUInt32BE(o + 8);
    const origLength = buf.readUInt32BE(o + 12);
    const raw = buf.subarray(offset, offset + compLength);
    tables[tag] = compLength < origLength ? zlib.inflateSync(raw) : raw;
  }
  return { tables, container: `WOFF, ${flavor === 'OTTO' ? 'CFF outlines' : 'TrueType outlines'}`, hmtxTransformed: false };
}

function readWoff2(buf) {
  const flavor = buf.toString('latin1', 4, 8);
  if (flavor === 'ttcf') throw new Error('WOFF2 font collections are not supported.');
  const numTables = buf.readUInt16BE(12);
  const totalCompressedSize = buf.readUInt32BE(20);
  let p = 48;
  const base128 = () => {
    let v = 0;
    for (let i = 0; i < 5; i++) {
      const b = buf[p++];
      v = v * 128 + (b & 0x7f);
      if (!(b & 0x80)) return v;
    }
    throw new Error('Malformed WOFF2 table directory.');
  };
  const dir = [];
  for (let i = 0; i < numTables; i++) {
    const flags = buf[p++];
    let tag;
    if ((flags & 0x3f) === 0x3f) { tag = buf.toString('latin1', p, p + 4); p += 4; } else tag = WOFF2_TAGS[flags & 0x3f];
    const version = flags >> 6;
    const origLength = base128();
    const transformed = tag === 'glyf' || tag === 'loca' ? version !== 3 : version !== 0;
    const length = transformed ? base128() : origLength;
    dir.push({ tag, length, transformed });
  }
  const data = zlib.brotliDecompressSync(buf.subarray(p, p + totalCompressedSize));
  const tables = {};
  let o = 0;
  let hmtxTransformed = false;
  for (const t of dir) {
    tables[t.tag] = data.subarray(o, o + t.length);
    o += t.length;
    if (t.tag === 'hmtx' && t.transformed) hmtxTransformed = true;
  }
  return { tables, container: `WOFF2, ${flavor === 'OTTO' ? 'CFF outlines' : 'TrueType outlines'}`, hmtxTransformed };
}

// ---------- tables ----------

function readNames(t) {
  if (!t) return {};
  const count = t.readUInt16BE(2);
  const stringOffset = t.readUInt16BE(4);
  const best = {};
  for (let i = 0; i < count; i++) {
    const o = 6 + i * 12;
    const platform = t.readUInt16BE(o);
    const language = t.readUInt16BE(o + 4);
    const nameId = t.readUInt16BE(o + 6);
    const length = t.readUInt16BE(o + 8);
    const start = stringOffset + t.readUInt16BE(o + 10);
    const raw = t.subarray(start, start + length);
    let text;
    let rank;
    if (platform === 3 || platform === 0) {
      text = Buffer.from(raw).swap16().toString('utf16le');
      rank = platform === 3 && language === 0x409 ? 3 : 2;
    } else {
      text = raw.toString('latin1');
      rank = 1;
    }
    if (!best[nameId] || rank > best[nameId].rank) best[nameId] = { text: text.trim(), rank };
  }
  return Object.fromEntries(Object.entries(best).map(([k, v]) => [k, v.text]));
}

function readAxes(t) {
  if (!t) return [];
  const axesOffset = t.readUInt16BE(4);
  const axisCount = t.readUInt16BE(8);
  const axisSize = t.readUInt16BE(10);
  const fixed = (o) => t.readInt32BE(o) / 65536;
  const axes = [];
  for (let i = 0; i < axisCount; i++) {
    const o = axesOffset + i * axisSize;
    axes.push({ tag: t.toString('latin1', o, o + 4), min: fixed(o + 4), def: fixed(o + 8), max: fixed(o + 12) });
  }
  return axes;
}

function readFeatures(t) {
  if (!t) return [];
  const listOffset = t.readUInt16BE(6);
  const count = t.readUInt16BE(listOffset);
  const tags = new Set();
  for (let i = 0; i < count; i++) tags.add(t.toString('latin1', listOffset + 2 + i * 6, listOffset + 6 + i * 6));
  return [...tags].sort();
}

function readCmap(t) {
  if (!t) return () => 0;
  const n = t.readUInt16BE(2);
  let pick = null;
  for (let i = 0; i < n; i++) {
    const o = 4 + i * 8;
    const platform = t.readUInt16BE(o);
    const encoding = t.readUInt16BE(o + 2);
    const offset = t.readUInt32BE(o + 4);
    const format = t.readUInt16BE(offset);
    let score = 0;
    if (format === 12 && ((platform === 3 && encoding === 10) || platform === 0)) score = 4;
    else if (format === 4 && ((platform === 3 && encoding === 1) || platform === 0)) score = 3;
    if (score && (!pick || score > pick.score)) pick = { score, offset, format };
  }
  if (!pick) return () => 0;
  const b = pick.offset;
  if (pick.format === 12) {
    const groups = t.readUInt32BE(b + 12);
    return (cp) => {
      let lo = 0;
      let hi = groups - 1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const g = b + 16 + mid * 12;
        const start = t.readUInt32BE(g);
        const end = t.readUInt32BE(g + 4);
        if (cp < start) hi = mid - 1;
        else if (cp > end) lo = mid + 1;
        else return t.readUInt32BE(g + 8) + (cp - start);
      }
      return 0;
    };
  }
  const segCount = t.readUInt16BE(b + 6) / 2;
  const endAt = b + 14;
  const startAt = endAt + segCount * 2 + 2;
  const deltaAt = startAt + segCount * 2;
  const rangeAt = deltaAt + segCount * 2;
  return (cp) => {
    if (cp > 0xffff) return 0;
    for (let i = 0; i < segCount; i++) {
      const end = t.readUInt16BE(endAt + i * 2);
      if (cp > end) continue;
      const start = t.readUInt16BE(startAt + i * 2);
      if (cp < start) return 0;
      const delta = t.readInt16BE(deltaAt + i * 2);
      const rangeOffset = t.readUInt16BE(rangeAt + i * 2);
      if (rangeOffset === 0) return (cp + delta) & 0xffff;
      const at = rangeAt + i * 2 + rangeOffset + (cp - start) * 2;
      if (at + 2 > t.length) return 0;
      const gid = t.readUInt16BE(at);
      return gid === 0 ? 0 : (gid + delta) & 0xffff;
    }
    return 0;
  };
}

function loadFont(file) {
  const buf = fs.readFileSync(file);
  const { tables, container, hmtxTransformed } = readTables(buf);
  for (const need of ['head', 'hhea', 'maxp']) if (!tables[need]) throw new Error(`Not a usable font file: the ${need} table is missing.`);
  const head = tables.head;
  const hhea = tables.hhea;
  const os2 = tables['OS/2'];
  const numHMetrics = hhea.readUInt16BE(34);
  const hmtx = tables.hmtx;
  const advance = (gid) => {
    const i = Math.min(gid, numHMetrics - 1);
    return hmtxTransformed ? hmtx.readUInt16BE(1 + i * 2) : hmtx.readUInt16BE(i * 4);
  };
  const font = {
    file, bytes: buf.length, container,
    names: readNames(tables.name),
    upm: head.readUInt16BE(18),
    glyphs: tables.maxp.readUInt16BE(4),
    hhea: { ascent: hhea.readInt16BE(4), descent: hhea.readInt16BE(6), lineGap: hhea.readInt16BE(8) },
    axes: readAxes(tables.fvar),
    gsub: readFeatures(tables.GSUB),
    gpos: readFeatures(tables.GPOS),
    fixedPitch: tables.post ? tables.post.readUInt32BE(12) !== 0 : false,
    glyphFor: readCmap(tables.cmap),
    advance: hmtx ? advance : null,
  };
  if (os2) {
    font.os2 = {
      weightClass: os2.readUInt16BE(4),
      fsType: os2.readUInt16BE(8),
      useTypoMetrics: (os2.readUInt16BE(62) & 0x80) !== 0,
      typo: { ascent: os2.readInt16BE(68), descent: os2.readInt16BE(70), lineGap: os2.readInt16BE(72) },
      win: { ascent: os2.readUInt16BE(74), descent: os2.readUInt16BE(76) },
      xHeight: os2.readUInt16BE(0) >= 2 && os2.length >= 90 ? os2.readInt16BE(86) : null,
      capHeight: os2.readUInt16BE(0) >= 2 && os2.length >= 90 ? os2.readInt16BE(88) : null,
    };
  }
  return font;
}

// ---------- reporting ----------

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i)).join('');
const COVERAGE = [
  ['Basic Latin', range(0x21, 0x7e)],
  ['Typographic punctuation', '‘’“”–—…·•†‡§¶©®™°′″«»‹›¡¿'],
  ['Currency', '€£$¥¢'],
  ['Figures and maths', '0123456789+−×÷=≠≤≥±%‰½¼¾'],
  ['Arrows', '←↑→↓'],
  ['Western European', 'ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿŒœŸ'],
  ['Central and Eastern European (Latin)', 'ĄąĆćČčĎďĐđĘęĚěĞğİıŁłŃńŇňŐőŘřŚśŠšŞşŤťŮůŰűŹźŻżŽžȘșȚț'],
  ['Vietnamese', 'ĂăĐđƠơƯưẠạẢảẤấẦầẨẩẪẫẬậẮắẰằẲẳẴẵẶặẸẹẺẻẼẽẾếỀềỂểỄễỆệỈỉỊịỌọỎỏỐốỒồỔổỖỗỘộỚớỜờỞởỠỡỢợỤụỦủỨứỪừỬửỮữỰựỲỳỴỵỶỷỸỹ'],
  ['Greek', range(0x391, 0x3a1) + range(0x3a3, 0x3a9) + range(0x3b1, 0x3c9) + 'άέήίόύώ'],
  ['Cyrillic (Russian)', range(0x410, 0x44f) + 'Ёё'],
];

const SAMPLE = 'The studio sets every page in the type the brand would choose, then tests it with real copy at real sizes. '
  + 'A fallback face is tuned so that when the web font arrives nothing on the page moves, and a reader on a slow '
  + 'connection never notices the swap. Headings, captions, prices and dates are all checked, not only paragraphs.';

const FALLBACKS = {
  arial: { local: 'Arial', files: ['C:/Windows/Fonts/arial.ttf', '/System/Library/Fonts/Supplemental/Arial.ttf', '/Library/Fonts/Arial.ttf'] },
  times: { local: 'Times New Roman', files: ['C:/Windows/Fonts/times.ttf', '/System/Library/Fonts/Supplemental/Times New Roman.ttf', '/Library/Fonts/Times New Roman.ttf'] },
  georgia: { local: 'Georgia', files: ['C:/Windows/Fonts/georgia.ttf', '/System/Library/Fonts/Supplemental/Georgia.ttf', '/Library/Fonts/Georgia.ttf'] },
  courier: { local: 'Courier New', files: ['C:/Windows/Fonts/cour.ttf', '/System/Library/Fonts/Supplemental/Courier New.ttf', '/Library/Fonts/Courier New.ttf'] },
};

const pct = (n) => (n * 100).toFixed(2) + '%';
const em = (font, v) => (v / font.upm).toFixed(3);
const missing = (font, text) => [...new Set([...text])].filter((ch) => !/\s/.test(ch) && font.glyphFor(ch.codePointAt(0)) === 0);

function averageAdvance(font, text) {
  let total = 0;
  let n = 0;
  for (const ch of text) {
    const gid = font.glyphFor(ch.codePointAt(0));
    if (gid === 0) continue;
    total += font.advance(gid);
    n++;
  }
  return n ? total / n / font.upm : 0;
}

function figures(font) {
  if (!font.advance) return 'unknown (no hmtx table)';
  const widths = [...'0123456789'].map((d) => font.glyphFor(d.codePointAt(0))).filter(Boolean).map((g) => font.advance(g));
  if (widths.length < 10) return 'unknown (digits missing)';
  const tabular = widths.every((w) => w === widths[0]);
  const has = (t) => font.gsub.includes(t);
  const switches = ['tnum', 'pnum', 'lnum', 'onum', 'zero'].filter(has);
  return `${tabular ? 'tabular (equal widths)' : 'proportional (unequal widths)'}; switches in the file: ${switches.join(' ') || 'none'}`;
}

function embedding(fsType) {
  if (fsType === undefined) return 'no OS/2 table';
  const parts = [];
  const level = fsType & 0x0e;
  if (level === 0) parts.push('installable embedding');
  if (level & 0x02) parts.push('restricted licence embedding');
  if (level & 0x04) parts.push('preview and print embedding');
  if (level & 0x08) parts.push('editable embedding');
  if (fsType & 0x100) parts.push('no subsetting');
  if (fsType & 0x200) parts.push('bitmap embedding only');
  return `${parts.join(', ')} (fsType ${fsType})`;
}

function report(font, opt) {
  const n = font.names;
  const out = [];
  out.push(`# ${n[16] || n[1] || path.basename(font.file)} ${n[17] || n[2] || ''}`.trim());
  out.push('');
  out.push(`File: ${font.file} (${(font.bytes / 1024).toFixed(1)} KB, ${font.container})`);
  out.push(`Version: ${n[5] || 'not stated'}`);
  out.push(`Designer: ${n[9] || 'not stated'}    Manufacturer: ${n[8] || 'not stated'}`);
  out.push(`Copyright: ${n[0] || 'not stated'}`);
  out.push(`Licence text: ${n[13] ? n[13].replace(/\s+/g, ' ').slice(0, 300) : 'not stated'}`);
  out.push(`Licence URL: ${n[14] || 'not stated'}`);
  out.push(`Embedding bits: ${embedding(font.os2?.fsType)}. A hint only: read the licence.`);
  out.push(`Glyphs: ${font.glyphs}    Units per em: ${font.upm}    Fixed pitch: ${font.fixedPitch ? 'yes' : 'no'}`);
  out.push('');
  out.push('## Variable axes');
  out.push(font.axes.length ? font.axes.map((a) => `${a.tag} ${a.min} to ${a.max} (default ${a.def})`).join('\n') : 'None: a static font.');
  out.push('');
  out.push('## OpenType features');
  out.push(`GSUB (substitution): ${font.gsub.join(' ') || 'none'}`);
  out.push(`GPOS (positioning): ${font.gpos.join(' ') || 'none'}`);
  out.push(`Default figures: ${figures(font)}`);
  out.push('');
  out.push('## Vertical metrics (in em)');
  out.push(`hhea  ascent ${em(font, font.hhea.ascent)}  descent ${em(font, font.hhea.descent)}  line gap ${em(font, font.hhea.lineGap)}`);
  if (font.os2) {
    const o = font.os2;
    out.push(`typo  ascent ${em(font, o.typo.ascent)}  descent ${em(font, o.typo.descent)}  line gap ${em(font, o.typo.lineGap)}  (USE_TYPO_METRICS ${o.useTypoMetrics ? 'set' : 'not set'})`);
    out.push(`win   ascent ${em(font, o.win.ascent)}  descent ${em(font, -o.win.descent)}`);
    if (o.xHeight) out.push(`x-height ${em(font, o.xHeight)}    cap height ${em(font, o.capHeight)}`);
    const same = (a, b) => a.ascent === b.ascent && Math.abs(a.descent) === Math.abs(b.descent);
    if (!same(font.hhea, o.typo) || font.hhea.lineGap !== o.typo.lineGap || !same(font.hhea, o.win)) {
      out.push('Note: the three metric sets differ, so line boxes can differ between operating systems. Set line-height explicitly and check on each platform.');
    }
  }
  out.push(`Content height of line-height: normal (hhea): ${((font.hhea.ascent - font.hhea.descent + font.hhea.lineGap) / font.upm).toFixed(3)} em`);
  out.push('');
  out.push('## Glyph coverage');
  for (const [name, chars] of COVERAGE) {
    const miss = missing(font, chars);
    out.push(`${name}: ${miss.length ? `missing ${miss.length} of ${[...chars].length}: ${miss.join(' ')}` : 'complete'}`);
  }
  if (opt.text) {
    const miss = missing(font, opt.text);
    out.push(`Your text (${[...new Set([...opt.text])].length} distinct characters): ${miss.length ? `MISSING ${miss.map((c) => `${c} U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`).join(', ')}` : 'complete'}`);
  }
  if (opt.fallback) {
    out.push('');
    out.push('## Fallback metric overrides');
    if (!font.advance) {
      out.push('This file has no hmtx table, so widths cannot be read.');
    } else {
      const key = opt.fallback.toLowerCase();
      const preset = FALLBACKS[key];
      const fbFile = preset ? preset.files.find((f) => fs.existsSync(f)) : opt.fallback;
      if (!fbFile || !fs.existsSync(fbFile)) {
        out.push(`Fallback font file not found for "${opt.fallback}". Pass a path to the fallback font file.`);
      } else {
        const fb = loadFont(fbFile);
        const text = opt.text || SAMPLE;
        const sizeAdjust = averageAdvance(font, text) / averageAdvance(fb, text);
        const localName = preset ? preset.local : fb.names[4] || fb.names[1];
        const family = n[16] || n[1] || 'Web Font';
        out.push(`Measured against ${localName} (${fbFile}) over ${opt.text ? 'your text' : 'the built-in English sample'}.`);
        if (font.axes.length) out.push('Variable font: widths are those of the default instance. Re-check other weights in the browser.');
        out.push('');
        out.push('@font-face {');
        out.push(`  font-family: "${family} Fallback";`);
        out.push(`  src: local("${localName}");`);
        out.push(`  size-adjust: ${pct(sizeAdjust)};`);
        out.push(`  ascent-override: ${pct(font.hhea.ascent / font.upm / sizeAdjust)};`);
        out.push(`  descent-override: ${pct(Math.abs(font.hhea.descent) / font.upm / sizeAdjust)};`);
        out.push(`  line-gap-override: ${pct(font.hhea.lineGap / font.upm / sizeAdjust)};`);
        out.push('}');
      }
    }
  }
  return out.join('\n');
}

// ---------- cli ----------

function usage() {
  console.error('Usage: font-inspect.mjs <font.ttf|otf|woff|woff2> [--text "<characters>"] [--text-file <file>] [--fallback arial|times|georgia|courier|<path>]');
  process.exit(2);
}

const args = process.argv.slice(2);
if (!args.length || args[0].startsWith('--')) usage();
const opt = {};
for (let i = 1; i < args.length; i += 2) {
  if (args[i + 1] === undefined) usage();
  if (args[i] === '--text') opt.text = args[i + 1];
  else if (args[i] === '--text-file') opt.text = fs.readFileSync(args[i + 1], 'utf8');
  else if (args[i] === '--fallback') opt.fallback = args[i + 1];
  else usage();
}
try {
  console.log(report(loadFont(args[0]), opt));
} catch (err) {
  console.error('Error: ' + err.message);
  process.exit(2);
}
