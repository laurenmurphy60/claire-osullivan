/*
 * Builds studio/seed/content.ndjson (the Studio's starting content) from
 * src/content/defaults.ts.
 *
 *   npm run seed:build
 *
 * The import only creates pages that don't exist yet in Sanity, so re-running
 * it never overwrites Claire's edits. Photos are left out: until Claire
 * uploads one, the site keeps using the original files in /public/images.
 */
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { defaults } from "../src/content/defaults.ts";

/** Sanity document id (and type) for each part of the content. */
const documents: Record<keyof typeof defaults, string> = {
  settings: "settings",
  home: "homePage",
  career: "careerPage",
  coaching: "coachingPage",
  sponsorship: "sponsorshipPage",
  contact: "contactPage",
  about: "aboutPage",
};

/** List item types, as named in studio/schemaTypes. */
const itemTypes: Record<string, string> = {
  "homePage.nextUp.items": "nextUpItem",
  "careerPage.experience.regions": "region",
  "careerPage.experience.stats": "stat",
  "careerPage.timeline.items": "timelineEntry",
  "careerPage.highlights.items": "highlight",
  "careerPage.media.items": "mediaItem",
  "coachingPage.formats.items": "sessionFormat",
  "coachingPage.teaser.disciplines": "discipline",
  "sponsorshipPage.why.proof": "proofPoint",
  "sponsorshipPage.ways.items": "partnershipOption",
  "sponsorshipPage.supporters.items": "supporter",
  "aboutPage.values.items": "value",
};

type Value = unknown;
const isObj = (v: Value): v is Record<string, Value> => typeof v === "object" && v !== null && !Array.isArray(v);
const isPhoto = (v: Value) => isObj(v) && "src" in v && "alt" in v;
const key = (path: string, i: number) => createHash("sha1").update(`${path}[${i}]`).digest("hex").slice(0, 12);

function convert(value: Value, path: string): Value {
  if (Array.isArray(value)) {
    return value.map((item, i) => {
      if (!isObj(item)) return item;
      const type = itemTypes[path];
      if (!type) throw new Error(`No list item type for ${path} in scripts/build-seed.ts`);
      return { _key: key(path, i), _type: type, ...(convert(item, path) as object) };
    });
  }
  if (isObj(value)) {
    const out: Record<string, Value> = {};
    for (const [k, v] of Object.entries(value)) {
      if (isPhoto(v) || v === "") continue; // photos stay as files; empty optional text stays unset
      out[k] = convert(v, `${path}.${k}`);
    }
    return out;
  }
  return value;
}

const lines = Object.entries(documents).map(([part, id]) =>
  JSON.stringify({ _id: id, _type: id, ...(convert(defaults[part as keyof typeof defaults], id) as object) }),
);

mkdirSync(new URL("../studio/seed/", import.meta.url), { recursive: true });
writeFileSync(new URL("../studio/seed/content.ndjson", import.meta.url), lines.join("\n") + "\n");
console.log(`Wrote ${lines.length} documents to studio/seed/content.ndjson`);
