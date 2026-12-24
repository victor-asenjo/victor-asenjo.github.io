// The preview image of each project when its link is shared: its sky, its icon and its screens (1200x630).
import sharp from "sharp";
import { getProjects, isPortrait } from "../../lib/projects.js";

const W = 1200;
const H = 630;
const round = (w, h, r) => Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="#fff"/></svg>`);

async function rounded(file, width, r) {
  const { data, info } = await sharp(file).resize({ width }).png().toBuffer({ resolveWithObject: true });
  return { input: await sharp(data).composite([{ input: round(info.width, info.height, r), blend: "dest-in" }]).png().toBuffer(), ...info };
}
// An overlay may not be larger than the canvas, so a tall screen is cut at the bottom edge.
async function place(img, left, top) {
  const height = Math.min(img.height, H - top);
  return { input: await sharp(img.input).extract({ left: 0, top: 0, width: img.width, height }).toBuffer(), left, top };
}

export async function getStaticPaths() {
  return (await getProjects()).map((p) => ({ params: { slug: p.slug }, props: { p } }));
}

export async function GET({ props: { p } }) {
  const file = (image) => image.fsPath;
  const sky = Buffer.from(
    `<svg width="${W}" height="${H}"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#0a1222"/><stop offset="1" stop-color="${p.tone}"/></linearGradient></defs>
     <rect width="${W}" height="${H}" fill="${p.tone}"/><rect width="${W}" height="${H}" fill="url(#g)" opacity=".6"/></svg>`
  );
  const ridges = await sharp("src/assets/horizon.webp").resize(W, H, { position: "bottom" }).grayscale().toBuffer();
  const layers = [{ input: ridges, blend: "multiply" }, await place(await rounded(file(p.icon), 200, 44), 110, 215)];
  if (p.shots.length > 1 && isPortrait(p.shots[0])) {
    layers.push(await place(await rounded(file(p.shots[1]), 300, 34), 800, 130), await place(await rounded(file(p.shots[0]), 300, 34), 480, 70));
  } else {
    layers.push(await place(await rounded(file(p.cover ?? p.shots[0]), 700, 24), 420, p.cover && p.cover.width / p.cover.height > 3 ? 235 : 135));
  }
  const jpg = await sharp(sky).composite(layers).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(jpg, { headers: { "Content-Type": "image/jpeg" } });
}
