// news-image-20261129 — sum up Sunday 29 November 2026's world news in one image.
//
// The image is built ahead of time and committed as entry.png: a newspaper
// front page (39 stories across 8 regions and 18 fields, 13 scene
// illustrations drawn in code, a giant serif date masthead, a PLACE · FIELD
// label + status pill + named sources on every pictured story, a numbers
// side panel, a UTC timeline, a map with numbered pins, a date check and an
// editor's check). This program copies entry.png to /output/entry.png byte-for-byte, then verifies
// the copy (byte length and sha256) so a truncated or corrupted write is
// caught instead of silently submitted. No network, standard library only.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = "/output";
const dst = join(outDir, "entry.png");

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

// Pre-flight validation of the source image. The copy check below only
// proves the output matches the source, so a truncated or corrupted
// source would still be submitted as a valid entry. Validate the source
// is a complete, well-formed PNG before copying anything.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const IEND_TRAILER = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);

function failValidation(reason) {
  console.error(`source validation failed: ${src} ${reason}`);
  process.exit(1);
}

const probe = readFileSync(src);
// A minimal PNG is 45 bytes: 8-byte signature + 25-byte IHDR chunk
// (4 length + 4 type + 13 data + 4 CRC) + 12-byte IEND chunk.
if (probe.length < 45 || !probe.subarray(0, 8).equals(PNG_SIGNATURE)) {
  failValidation("is not a PNG file (bad or missing 8-byte signature)");
}
if (probe.subarray(12, 16).toString("ascii") !== "IHDR") {
  failValidation("has no IHDR chunk where the first chunk must be");
}
const width = probe.readUInt32BE(16);
const height = probe.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  failValidation(
    `has dimensions ${width}x${height}, ` +
      `expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
  );
}
if (!probe.subarray(probe.length - 12).equals(IEND_TRAILER)) {
  failValidation("is truncated (no IEND trailer at the end of the file)");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

// Verify the copy byte-for-byte: a partial or corrupted write must fail
// loudly instead of producing a bad entry.
const srcBuf = readFileSync(src);
const dstBuf = readFileSync(dst);
const srcHash = sha256(srcBuf);
const dstHash = sha256(dstBuf);
if (srcBuf.length !== dstBuf.length || srcHash !== dstHash) {
  console.error(
    `verification failed: ${dst} does not match ${src} ` +
      `(source ${srcBuf.length} bytes sha256 ${srcHash}, ` +
      `output ${dstBuf.length} bytes sha256 ${dstHash})`,
  );
  process.exit(1);
}
console.log(
  `wrote ${dst} (${dstBuf.length} bytes, sha256 ${dstHash}) — verified identical to ${src}`,
);
