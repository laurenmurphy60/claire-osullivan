import { cache } from "react";
import { defaults } from "@/content/defaults";
import type { Content, Pic } from "@/content/types";

/*
 * Reads Claire's content from Sanity (published documents only) and shapes it
 * like `defaults`. No SDK: the dataset is public, so this is one cached GET
 * against Sanity's CDN per minute at most.
 *
 * Fallback rules, so the site never renders blank:
 * - Sanity unreachable, or a page not created yet → that page's defaults.
 * - A section or required field missing → its default.
 * - Lists come from Sanity as they are; an empty optional field in a list
 *   item (e.g. a timeline entry with no notes) stays empty.
 * - A photo not uploaded yet → the original file under /public/images.
 */

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "977sgffl",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-02-19",
};

/** Seconds before published edits show on the site. */
export const REVALIDATE_SECONDS = 60;

const img = (field: string) =>
  `${field}{alt,hotspot,crop,"url":asset->url,"w":asset->metadata.dimensions.width,"h":asset->metadata.dimensions.height}`;
const header = `header{...,${img("image")}}`;

const QUERY = `{
  "settings": *[_id == "settings"][0],
  "home": *[_id == "homePage"][0]{..., hero{..., ${img("image")}}, wideImage{..., ${img("image")}}, nextUp{..., items[]{..., ${img("image")}}}},
  "career": *[_id == "careerPage"][0]{..., ${header}},
  "coaching": *[_id == "coachingPage"][0]{..., ${header}, teaser{..., ${img("image")}}},
  "sponsorship": *[_id == "sponsorshipPage"][0]{..., ${header}, supporters{..., items[]{..., ${img("logo")}}}},
  "contact": *[_id == "contactPage"][0]{..., ${header}},
  "about": *[_id == "aboutPage"][0]{..., ${header}, ${img("portrait")}}
}`;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
/** Default values shaped { src, alt } are photo slots. */
const isPicSlot = (v: unknown) => isObj(v) && "src" in v && "alt" in v;

type SanityImage = {
  alt?: string;
  url?: string;
  w?: number;
  h?: number;
  hotspot?: { x: number; y: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

/** Sanity image → Pic, applying Claire's crop and focus point. */
function toPic(value: unknown): Pic | undefined {
  if (!isObj(value) || typeof value.url !== "string") return undefined;
  const { url, w, h, hotspot, crop, alt } = value as SanityImage;
  let src = url;
  let x = hotspot?.x ?? 0.5;
  let y = hotspot?.y ?? 0.5;
  if (crop && w && h && (crop.top || crop.bottom || crop.left || crop.right)) {
    const cw = 1 - crop.left - crop.right;
    const ch = 1 - crop.top - crop.bottom;
    src = `${url}?rect=${[crop.left * w, crop.top * h, cw * w, ch * h].map(Math.round).join(",")}`;
    x = (x - crop.left) / cw;
    y = (y - crop.top) / ch;
  }
  const pct = (n: number) => `${Math.round(Math.min(Math.max(n, 0), 1) * 100)}%`;
  return { src, alt: alt ?? "", objectPosition: hotspot ? `${pct(x)} ${pct(y)}` : undefined };
}

/** List item: optional text left empty stays empty; a missing photo has no src. */
function mergeItem(template: unknown, value: unknown): unknown {
  if (typeof template === "string") return typeof value === "string" ? value : "";
  if (isPicSlot(template)) return toPic(value) ?? { alt: "" };
  if (!isObj(template)) return value ?? template;
  const source = isObj(value) ? value : {};
  const out: Obj = {};
  for (const key of Object.keys(template)) out[key] = mergeItem(template[key], source[key]);
  return out;
}

/** Section or field: Sanity's value, or the default when it's missing. */
function merge<T>(def: T, value: unknown): T {
  if (value === undefined || value === null) return def;
  if (Array.isArray(def)) {
    if (!Array.isArray(value)) return def;
    const template = def[0];
    return (template === undefined ? value : value.map((item) => mergeItem(template, item))) as T;
  }
  if (isPicSlot(def)) return (toPic(value) ?? def) as T;
  if (isObj(def)) {
    if (!isObj(value)) return def;
    const out: Obj = {};
    for (const key of Object.keys(def)) out[key] = merge(def[key], value[key]);
    return out as T;
  }
  return (typeof value === typeof def ? value : def) as T;
}

async function fetchContent(): Promise<Partial<Record<keyof Content, unknown>> | null> {
  const { projectId, dataset, apiVersion } = sanityConfig;
  const url =
    `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}` +
    `?query=${encodeURIComponent(QUERY)}&perspective=published`;
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS, tags: ["sanity"] } });
    if (!res.ok) throw new Error(`Sanity responded ${res.status}`);
    const json = (await res.json()) as { result?: Partial<Record<keyof Content, unknown>> };
    return json.result ?? null;
  } catch (error) {
    console.error("Sanity content unavailable, using defaults.", error);
    return null;
  }
}

/** All site content. Cached per request; refreshed from Sanity every minute. */
export const getContent = cache(async (): Promise<Content> => {
  const cms = (await fetchContent()) ?? {};
  const content = merge(defaults, cms);

  // Sponsor logos aren't in the defaults, so carry them across separately.
  const supporters = (cms.sponsorship as { supporters?: { items?: unknown[] } } | undefined)?.supporters?.items;
  if (Array.isArray(supporters)) {
    content.sponsorship.supporters.items = content.sponsorship.supporters.items.map((item, i) => ({
      ...item,
      logo: toPic((supporters[i] as Obj | undefined)?.logo),
    }));
  }
  return content;
});
