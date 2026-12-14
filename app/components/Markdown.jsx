import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { resolveMarkdownHref } from "../../lib/content.mjs";
import Diagram from "./Diagram.jsx";
import { isVideoFile, videoEmbed } from "../../lib/embed.mjs";

// A relative image path is a file beside the Markdown in content/, served by app/media/.
function resolveMediaSrc(src, dir) {
  if (typeof src !== "string" || /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(src)) return src;
  const parts = [...dir.split("/"), ...src.split("/")].filter((part) => part && part !== ".");
  const resolved = [];
  for (const part of parts) part === ".." ? resolved.pop() : resolved.push(part);
  return `/media/${resolved.map(encodeURIComponent).join("/")}`;
}

function caption(alt = "") {
  return alt.replace(/^(?:video|audio|youtube)\s*:\s*/i, "").trim();
}

// ![caption](link): a picture, or a player when the link is a YouTube/Vimeo/Drive video, a video file, audio, or a PDF.
function Media({ src, alt = "" }) {
  if (typeof src !== "string") return null;
  const label = caption(alt);
  const embed = videoEmbed(src);
  const video = /^video\s*:/i.test(alt) || isVideoFile(src);
  const audio = /^audio\s*:/i.test(alt) || /\.(?:mp3|m4a|wav|ogg)(?:[?#]|$)/i.test(src);

  if (/\.pdf(?:[?#]|$)/i.test(src)) {
    return (
      <span className="media-embed pdf-embed">
        <iframe src={`${src}#view=FitH`} title={label || "PDF"} loading="lazy" />
        <a className="media-caption" href={src} target="_blank" rel="noreferrer">{label ? `${label} · ` : ""}Open the PDF ↗</a>
      </span>
    );
  }
  if (embed) {
    return (
      <span className="media-embed video-embed">
        <span className={embed.vertical ? "video-ratio video-ratio-vertical" : "video-ratio"}><iframe src={embed.src} title={label || "Embedded video"} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></span>
        {label && <span className="media-caption">{label}</span>}
      </span>
    );
  }
  if (video) {
    return (
      <span className="media-embed">
        <video src={src} controls playsInline preload="metadata">Your browser does not support embedded video.</video>
        {label && <span className="media-caption">{label}</span>}
      </span>
    );
  }
  if (audio) {
    return (
      <span className="media-embed audio-embed">
        <audio src={src} controls preload="metadata">Your browser does not support embedded audio.</audio>
        {label && <span className="media-caption">{label}</span>}
      </span>
    );
  }
  return (
    <span className="media-embed">
      <img src={src} alt={alt} loading="lazy" />
      {alt && <span className="media-caption">{alt}</span>}
    </span>
  );
}

// Each ## heading and what follows it, up to the next ##, becomes a <section class="note-section">: one topic, so the
// "sections" color mode can alternate colors between them. Anything before the first ## stays as it is.
function rehypeSections() {
  return (tree) => {
    const children = [];
    let section = null;
    for (const node of tree.children) {
      if (node.type === "element" && node.tagName === "h2") {
        section = { type: "element", tagName: "section", properties: { className: ["note-section"] }, children: [] };
        children.push(section);
      }
      (section ? section.children : children).push(node);
    }
    tree.children = children;
  };
}

// The text of a ```mermaid block, or null for any other <pre>.
function mermaidSource(node) {
  const code = node?.children?.find((child) => child.tagName === "code");
  const classes = code?.properties?.className || [];
  if (!classes.includes("language-mermaid")) return null;
  return code.children.map((child) => child.value || "").join("");
}

export default function Markdown({ doc }) {
  const dir = doc.dir || "";
  const body = doc.content.replace(/^\s*#\s+[^\n]+(?:\r?\n|$)/, "");
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug, rehypeSections]}
      components={{
        // [Label](https://… "button") on a line of its own: a large call-to-action button.
        a: ({ href, title, children }) => {
          // A relative link to a file beside the document (a PDF, an image) opens the file itself.
          const file = typeof href === "string" && /\.(?:pdf|png|jpe?g|gif|webp|svg|mp3|m4a|wav)(?:[?#]|$)/i.test(href);
          const resolved = file ? resolveMediaSrc(href, dir) : resolveMarkdownHref(href, dir);
          const external = /^https?:\/\//i.test(resolved);
          const button = title === "button";
          return (
            <a href={resolved} className={button ? "markdown-button" : undefined} title={button ? undefined : title} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
              {children}{button && external && <span aria-hidden="true"> ↗</span>}
            </a>
          );
        },
        img: ({ src, alt }) => {
          const resolved = resolveMediaSrc(src, dir);
          return <Media src={resolved} alt={alt} />;
        },
        pre: ({ node, children }) => {
          const source = mermaidSource(node);
          return source === null ? <pre>{children}</pre> : <Diagram source={source} />;
        },
        p: ({ node, children }) => {
          const only = node?.children?.length === 1 ? node.children[0] : null;
          if (only?.tagName === "img") return <div className="media-paragraph">{children}</div>;
          if (only?.tagName === "a" && only.properties?.title === "button") return <div className="button-paragraph">{children}</div>;
          return <p>{children}</p>;
        },
      }}
    >
      {body}
    </ReactMarkdown>
  );
}
