import { readdirSync } from "node:fs";
import path from "node:path";
import { demos, type Demo } from "@/content/site";

export type Reel = Demo & {
  /** Clean instagram.com address, or null while no valid link is set. */
  href: string | null;
  /** Cover image in public/reels, or null while there is none. */
  cover: string | null;
};

const COVER_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

/** Accepts any copied reel link, including ones with ?igsh=... on the end. */
function normaliseReelUrl(url: string) {
  const match = url.match(
    /^https?:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/i,
  );
  if (!match) return null;
  const kind = match[1].toLowerCase().replace("reels", "reel");
  return `https://www.instagram.com/${kind}/${match[2]}/`;
}

/** Runs at build time, so new links and covers appear on the next deploy. */
export function getReels(): Reel[] {
  const files = readdirSync(path.join(process.cwd(), "public", "reels"));

  return demos.map((demo) => {
    const href = normaliseReelUrl(demo.instagramUrl.trim());
    if (demo.instagramUrl && !href) {
      throw new Error(`content/site.ts: "${demo.instagramUrl}" is not an Instagram reel link.`);
    }
    const cover = COVER_EXTENSIONS.map((ext) =>
      files.find((name) => name.toLowerCase() === demo.id + ext),
    ).find(Boolean);
    return { ...demo, href, cover: cover ? `/reels/${cover}` : null };
  });
}
