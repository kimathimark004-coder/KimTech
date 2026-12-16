import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const favicon = await readFile(
    path.join(process.cwd(), "public", "brand", "kimtech-favicon.svg"),
  );
  const icon = await sharp(favicon, { density: 192 })
    .resize(size.width, size.height)
    .png()
    .toBuffer();

  return new Response(new Uint8Array(icon), {
    headers: { "Content-Type": contentType },
  });
}
