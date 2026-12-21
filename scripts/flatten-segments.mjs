// Post-build: Next's static export writes segment prefetch payloads in nested folders
// (team/__next.team/__PAGE__.txt) while the client router requests the dotted flat name
// (team/__next.team.__PAGE__.txt). Plain static hosts cannot map one to the other, so
// write a flat copy next to each nested file.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name === "_next") continue;
    if (entry.name.startsWith("__next.")) flatten(full, dir, entry.name);
    else walk(full);
  }
}

function flatten(segDir, parent, prefix) {
  for (const entry of fs.readdirSync(segDir, { withFileTypes: true })) {
    const full = path.join(segDir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(full, parent, name);
    else {
      fs.copyFileSync(full, path.join(parent, name));
      copied++;
    }
  }
}

walk(out);
console.log(`flatten-segments: wrote ${copied} flat prefetch files`);
