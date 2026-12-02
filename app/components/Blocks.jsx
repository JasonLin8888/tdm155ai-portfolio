import Link from "next/link";
import { docPreview, isVideoFile, videoEmbed } from "../../lib/embed.mjs";

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

// The finished piece at the top of a project page: an embedded player, or a placeholder until there's a link.
export function VideoFrame({ src, title, vertical: forceVertical }) {
  const embed = videoEmbed(src);
  const vertical = forceVertical ?? (!src || embed?.vertical);
  const frame = `film-frame${vertical ? " film-frame-vertical" : ""}`;
  if (!src) {
    return (
      <div className={`${frame} film-frame-empty`}>
        <p>Coming soon</p>
      </div>
    );
  }
  return (
    <div className={frame}>
      {embed ? (
        <iframe src={embed.src} title={title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
      ) : isVideoFile(src) ? (
        <video src={src} controls playsInline preload="metadata" />
      ) : (
        <a className="film-frame-link" href={src} target="_blank" rel="noreferrer">Watch the video ↗</a>
      )}
    </div>
  );
}

// A folder's subfolders (and documents) as a grid of numbered cards. `numbering`: "roman" (I, II…), "week" (01, 02…).
export function CardGrid({ items, numbering = "roman", label }) {
  if (!items.length) return <p className="empty-state">Nothing here yet.</p>;
  return (
    <nav className={`behind-grid behind-grid-${Math.min(items.length, 4)}`} aria-label={label}>
      {items.map((item, index) => (
        <Link href={item.href} className={`behind-card${item.status ? " behind-card-pending" : ""}`} key={item.slug}>
          <span className="behind-numeral" aria-hidden="true">
            {numbering === "week" ? String(index + 1).padStart(2, "0") : numerals[index] || index + 1}
          </span>
          <strong>{item.title}</strong>
          {(item.subtitle || item.description) && <span className="behind-summary">{item.subtitle || item.description}</span>}
          {item.status && <span className="behind-status">{item.status}</span>}
          <span className="behind-arrow" aria-hidden="true">→</span>
        </Link>
      ))}
    </nav>
  );
}

// The links at the top of a page that has them (the weekly pages): the Google Doc, the video, the repos, anything else.
// The doc and the video are also embedded below the buttons.
export function Resources({ entry }) {
  const buttons = [
    entry.doc && { title: "Google Doc", href: entry.doc },
    entry.video && { title: "Video", href: entry.video },
    ...entry.repos.map((repo) => ({ ...repo, title: repo.title === "Repository" ? "GitHub repo" : repo.title })),
    ...entry.links,
  ].filter(Boolean);
  if (!buttons.length) return null;
  const embed = videoEmbed(entry.video);
  const preview = docPreview(entry.doc);
  return (
    <section className="resources" aria-label="Materials">
      <div className="resource-buttons">
        {buttons.map((button) => (
          <a key={button.href} className="resource-button" href={button.href} target="_blank" rel="noreferrer">
            {button.title} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
      {embed && (
        <div className="resource-video">
          <span className={embed.vertical ? "video-ratio video-ratio-vertical" : "video-ratio"}>
            <iframe src={embed.src} title={`${entry.title}: video`} loading="lazy" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
          </span>
        </div>
      )}
      {preview && (
        <details className="resource-doc">
          <summary>Read the Google Doc here</summary>
          <iframe src={preview} title={`${entry.title}: Google Doc`} loading="lazy" />
        </details>
      )}
    </section>
  );
}
