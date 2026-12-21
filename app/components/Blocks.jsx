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
  const covers = items.some((item) => item.cover);
  return (
    <nav className={`behind-grid behind-grid-${Math.min(items.length, 4)}${covers ? " behind-grid-covers" : ""}`} aria-label={label}>
      {items.map((item, index) => (
        <Link href={item.href} className={`behind-card${item.status ? " behind-card-pending" : ""}`} key={item.slug}>
          <span className="behind-head">
            <span className="behind-numeral" aria-hidden="true">
              {numbering === "week" ? String(index + 1).padStart(2, "0") : numerals[index] || index + 1}
            </span>
            <strong>{item.title}</strong>
            {(item.subtitle || item.description) && <span className="behind-summary">{item.subtitle || item.description}</span>}
          </span>
          {covers && (item.cover
            ? <img className="behind-cover" src={item.cover} alt="" loading="lazy" />
            : <span className="behind-cover behind-cover-empty">Preview coming soon</span>)}
          <span className="behind-foot">
            {item.status && <span className="behind-status">{item.status}</span>}
            <span className="behind-arrow" aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}

// The links at the top of a page that has them (the weekly pages): the Google Doc, the reflection video, the repos,
// anything else. The Google Doc is previewed below the buttons (open when the page has nothing else to show); the
// reflection video is embedded at the end of the page by <Reflection>, so the week's work comes first.
export function Resources({ entry }) {
  const buttons = [
    entry.doc && { title: "Google Doc", href: entry.doc },
    entry.video && { title: "Reflection video", href: entry.video },
    ...entry.repos.map((repo) => ({ ...repo, title: repo.title === "Repository" ? "GitHub repo" : repo.title })),
    ...entry.links,
  ].filter(Boolean);
  if (!buttons.length) return null;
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
      {preview && (
        <details className="resource-doc" open={!entry.content.trim()}>
          <summary>Read the Google Doc here</summary>
          <iframe src={preview} title={`${entry.title}: Google Doc`} loading="lazy" />
        </details>
      )}
    </section>
  );
}

// The page's reflection at the end of the page, under a "Reflection" heading: its `video:` on a weekly page, or the
// parts listed in `reflection:` (each under its own title).
export function Reflection({ entry }) {
  const parts = (entry.reflection?.length ? entry.reflection : entry.video ? [{ title: "", href: entry.video }] : [])
    .map((part) => ({ ...part, embed: videoEmbed(part.href) }))
    .filter((part) => part.embed);
  if (!parts.length) return null;
  return (
    <section className="reflection" aria-labelledby="reflection-title">
      <h2 id="reflection-title">Reflection</h2>
      <p className="reflection-note">
        My 5-minute video reflection on this week&rsquo;s work{parts.length > 1 ? `, in ${parts.length} parts` : ""}.
      </p>
      {parts.map((part, index) => (
        <div className="reflection-part" key={part.href}>
          {parts.length > 1 && <h3>{part.title === "Reflection" ? `Part ${index + 1}` : part.title}</h3>}
          <span className={part.embed.vertical ? "video-ratio video-ratio-vertical" : "video-ratio"}>
            <iframe src={part.embed.src} title={`${entry.title}: reflection${parts.length > 1 ? `, part ${index + 1}` : ""}`} loading="lazy" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
          </span>
        </div>
      ))}
    </section>
  );
}
