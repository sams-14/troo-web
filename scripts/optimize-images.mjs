#!/usr/bin/env node
// =================================================================
// Image optimization pipeline
// -----------------------------------------------------------------
// Walks every JPG/JPEG/PNG under public/images/biz/ and for each:
//   1. Resizes so the longest edge is at most MAX_DIMENSION px.
//   2. Writes a WebP sibling at QUALITY (hero.jpg -> hero.webp).
//   3. Re-encodes the original JPG/PNG at QUALITY as a fallback
//      for browsers that don't support WebP.
//
// Incremental: if a .webp sibling exists and is newer than the
// source, the file is left alone. Delete the .webp to force a
// re-encode after tweaking the source.
// =================================================================
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const IMG_ROOT = path.join(ROOT, 'public', 'images', 'biz');

const QUALITY = 72;
const MAX_DIMENSION = 1920;
const SKIP_BELOW_BYTES = 5 * 1024; // 5 KB — leave tiny icons alone
const SOURCE_EXTS = new Set(['.jpg', '.jpeg', '.png']);

/** Recursive file walk that yields absolute file paths. */
async function* walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walk(full);
    } else if (entry.isFile()) {
      yield full;
    }
  }
}

/** Human-readable byte formatter — "1.2 MB", "94 KB", "812 B". */
function fmtBytes(n) {
  if (n >= 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${n} B`;
}

/** Best-effort mtime — null if the file doesn't exist. */
async function mtimeOrNull(p) {
  try {
    const s = await fs.stat(p);
    return s.mtimeMs;
  } catch {
    return null;
  }
}

async function optimizeOne(srcPath) {
  const ext = path.extname(srcPath).toLowerCase();
  if (!SOURCE_EXTS.has(ext)) return null;

  const srcStat = await fs.stat(srcPath);
  if (srcStat.size < SKIP_BELOW_BYTES) {
    return { srcPath, skipped: 'tiny', before: srcStat.size };
  }

  const webpPath = srcPath.replace(/\.(jpe?g|png)$/i, '.webp');
  const webpMtime = await mtimeOrNull(webpPath);
  if (webpMtime !== null && webpMtime >= srcStat.mtimeMs) {
    return { srcPath, skipped: 'fresh', before: srcStat.size };
  }

  const buf = await fs.readFile(srcPath);
  const meta = await sharp(buf).metadata();

  const longest = Math.max(meta.width || 0, meta.height || 0);
  const needsResize = longest > MAX_DIMENSION;
  const resizeOpts = needsResize
    ? { width: MAX_DIMENSION, height: MAX_DIMENSION, fit: 'inside', withoutEnlargement: true }
    : null;

  // --- WebP sibling ---
  let webpPipeline = sharp(buf);
  if (resizeOpts) webpPipeline = webpPipeline.resize(resizeOpts);
  const webpBuf = await webpPipeline.webp({ quality: QUALITY }).toBuffer();
  await fs.writeFile(webpPath, webpBuf);

  // --- Re-encode original at QUALITY as the JPG/PNG fallback ---
  let fbPipeline = sharp(buf);
  if (resizeOpts) fbPipeline = fbPipeline.resize(resizeOpts);
  let fbBuf;
  if (ext === '.png') {
    fbBuf = await fbPipeline
      .png({ quality: QUALITY, compressionLevel: 9, adaptiveFiltering: true })
      .toBuffer();
  } else {
    fbBuf = await fbPipeline.jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer();
  }

  const fallbackImproved = fbBuf.length < buf.length;
  if (fallbackImproved) {
    await fs.writeFile(srcPath, fbBuf);
  } else {
    fbBuf = buf;
  }

  return {
    srcPath,
    webpPath,
    before: srcStat.size,
    afterFallback: fbBuf.length,
    afterWebp: webpBuf.length,
    resized: needsResize,
  };
}

async function main() {
  console.log(`\n  Optimizing images under ${path.relative(ROOT, IMG_ROOT)}`);
  console.log(`  Quality: ${QUALITY}  Max edge: ${MAX_DIMENSION}px\n`);

  const results = [];
  let totalBefore = 0;
  let totalAfter = 0;
  let processed = 0;
  let skipped = 0;

  for await (const file of walk(IMG_ROOT)) {
    const r = await optimizeOne(file);
    if (!r) continue;
    results.push(r);

    const rel = path.relative(IMG_ROOT, r.srcPath);
    if (r.skipped) {
      skipped++;
      console.log(`  skip   ${rel}  (${r.skipped}, ${fmtBytes(r.before)})`);
      continue;
    }

    processed++;
    totalBefore += r.before;
    totalAfter += r.afterWebp;
    const pct = Math.round(100 - (r.afterWebp / r.before) * 100);
    const tag = r.resized ? ' (resized)' : '';
    console.log(
      `  ok     ${rel}  ${fmtBytes(r.before)} → jpg ${fmtBytes(
        r.afterFallback
      )} / webp ${fmtBytes(r.afterWebp)}  (-${pct}% webp)${tag}`
    );
  }

  console.log(
    `\n  Done. ${processed} optimized, ${skipped} skipped.  Total: ${fmtBytes(
      totalBefore
    )} → ${fmtBytes(totalAfter)} (webp)\n`
  );
}

main().catch((err) => {
  console.error('image optimization failed:', err);
  process.exit(1);
});
