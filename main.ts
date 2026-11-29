// Stage the 29 November 2026 news image: confirm the composed PNG is a
// complete 1024x1024 file, copy it to /output/entry.png, print its digest.
import * as fs from "node:fs";
import * as crypto from "node:crypto";
import * as path from "node:path";

const HERE = import.meta.dirname;
const SOURCE = path.join(HERE, "entry.png");
const TARGET_DIR = "/output";
const TARGET = path.join(TARGET_DIR, "entry.png");

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const IEND_TAIL = [0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82];

function fail(why) {
  console.error(`rejected: ${why}`);
  process.exit(1);
}

function be32(buf, at) {
  return buf.readUInt32BE(at);
}

function inspectPng(buf) {
  if (buf.length < 45) {
    fail("file is too short to be a PNG at all");
  }
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (buf[i] !== PNG_MAGIC[i]) {
      fail("first 8 bytes are not the PNG signature");
    }
  }
  const firstChunk = buf.toString("latin1", 12, 16);
  if (firstChunk !== "IHDR") {
    fail(`first chunk is ${firstChunk}, not IHDR`);
  }
  const width = be32(buf, 16);
  const height = be32(buf, 20);
  if (width !== 1024 || height !== 1024) {
    fail(`canvas is ${width} by ${height}, not 1024 by 1024`);
  }
  for (let i = 0; i < IEND_TAIL.length; i++) {
    if (buf[buf.length - 12 + i] !== IEND_TAIL[i]) {
      fail("last 12 bytes are not the IEND trailer: file looks cut off");
    }
  }
}

const bytes = fs.readFileSync(SOURCE);
inspectPng(bytes);
fs.mkdirSync(TARGET_DIR, { recursive: true });
fs.copyFileSync(SOURCE, TARGET);
const staged = fs.readFileSync(TARGET);
const digest = crypto.createHash("sha256").update(staged).digest("hex");
console.log(`wrote ${TARGET} (${staged.length} bytes) sha256 ${digest}`);
