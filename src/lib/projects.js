import { getCollection } from "astro:content";
import { KINDS } from "../data/kinds.js";

// Images are found by file name, so a project never lists them:
//   icon.*   square icon (required)      cover.*   wide artwork      shot-1.*, shot-2.* ...   screenshots
const files = import.meta.glob("/src/content/projects/*/*.{webp,png,jpg}", { eager: true, import: "default" });

function imagesOf(slug) {
  const mine = Object.entries(files)
    .filter(([path]) => path.startsWith(`/src/content/projects/${slug}/`))
    .map(([path, image]) => ({ file: path.split("/").pop().replace(/\.\w+$/, ""), image }));
  const named = (name) => mine.find((m) => m.file === name)?.image;
  const icon = named("icon");
  if (!icon) throw new Error(`src/content/projects/${slug}: add an icon.webp or icon.png`);
  const shots = mine
    .filter((m) => m.file.startsWith("shot-"))
    .sort((a, b) => a.file.localeCompare(b.file, "en", { numeric: true }))
    .map((m) => m.image);
  return { icon, cover: named("cover"), shots };
}

export async function getProjects() {
  const entries = await getCollection("projects");
  return entries
    .map((entry) => ({ entry, slug: entry.id, url: `/work/${entry.id}/`, ...entry.data, ...imagesOf(entry.id), kindInfo: KINDS[entry.data.kind] }))
    .sort((a, b) => a.order - b.order);
}

export const isPortrait = (image) => image.height > image.width;

export function linksOf({ links }) {
  return [
    ["play", "Get it on Google Play"],
    ["app", "Open the bot"],
    ["site", links.play || links.app ? "Website" : "Open the site"],
    ["download", "Download"],
    ["repo", "Source code"],
  ]
    .filter(([key]) => links[key])
    .map(([key, label]) => ({ key, label, href: links[key] }));
}
