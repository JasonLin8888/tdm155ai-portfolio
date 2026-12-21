// Turning a link into something a page can embed. No Node modules: safe for client components too.

// A YouTube, Vimeo, or Google Drive video link → { src, vertical } for an <iframe>; null for anything else.
export function videoEmbed(url) {
  if (typeof url !== "string" || !url) return null;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  const host = parsed.hostname.replace(/^www\.|^m\./, "");
  if (host === "youtu.be") return { src: `https://www.youtube-nocookie.com/embed/${parsed.pathname.slice(1)}`, vertical: false };
  if (host.endsWith("youtube.com")) {
    const list = parsed.searchParams.get("list");
    if (parsed.pathname === "/playlist" && list) return { src: `https://www.youtube-nocookie.com/embed/videoseries?list=${list}`, vertical: false };
    const short = parsed.pathname.match(/^\/shorts\/([^/]+)/)?.[1];
    const id = short || parsed.searchParams.get("v") || parsed.pathname.match(/^\/embed\/([^/]+)/)?.[1];
    return id ? { src: `https://www.youtube-nocookie.com/embed/${id}`, vertical: Boolean(short) } : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = parsed.pathname.match(/(\d+)/)?.[1];
    return id ? { src: `https://player.vimeo.com/video/${id}`, vertical: false } : null;
  }
  if (host === "drive.google.com") {
    const id = parsed.pathname.match(/\/file\/d\/([^/]+)/)?.[1] || parsed.searchParams.get("id");
    return id ? { src: `https://drive.google.com/file/d/${id}/preview`, vertical: false } : null;
  }
  return null;
}

// A Google Doc / Slides / Sheets link → its read-only preview address (works when the file is shared "anyone with the
// link"); null for anything else.
export function docPreview(url) {
  if (typeof url !== "string") return null;
  const match = url.match(/^https:\/\/docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([^/]+)/);
  return match ? `https://docs.google.com/${match[1]}/d/${match[2]}/preview` : null;
}

export function isVideoFile(src) {
  return typeof src === "string" && /\.(?:mp4|webm|mov|m4v)(?:[?#]|$)/i.test(src);
}

// A still for a YouTube video link (for thumbnails on cards and lists); null for anything else.
export function videoThumbnail(url) {
  const id = videoEmbed(url)?.src.match(/youtube-nocookie\.com\/embed\/([^/?]+)/)?.[1];
  return id && id !== "videoseries" ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}
