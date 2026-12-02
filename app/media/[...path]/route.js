import { readFile } from "node:fs/promises";
import path from "node:path";
import { getMediaFiles, mediaFile, mediaTypes } from "../../../lib/content.mjs";

// Pictures, PDFs, and audio saved beside the Markdown in content/ (content/midterm/process/_images/a.jpg is
// /media/midterm/process/_images/a.jpg). Built ahead of time, so the deployed site serves them as static files.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getMediaFiles()).map((segments) => ({ path: segments }));
}

export async function GET(request, { params }) {
  const { path: segments } = await params;
  const file = mediaFile(segments);
  const type = file && mediaTypes[path.extname(file).toLowerCase()];
  if (!type) return new Response("Not found", { status: 404 });
  try {
    return new Response(await readFile(/* turbopackIgnore: true */ file), { headers: { "Content-Type": type } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
