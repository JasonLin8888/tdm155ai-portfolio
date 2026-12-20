import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntries, getEntry, getRoot } from "../../lib/content.mjs";
import { CardGrid, Reflection, Resources, VideoFrame } from "../components/Blocks.jsx";
import { SiteFooter, SiteHeader } from "../components/Chrome.jsx";
import Markdown from "../components/Markdown.jsx";

// Every file and folder in content/, at the same path (see lib/content.mjs), built ahead of time. A new file shows up
// in `pnpm dev` without a restart.

export async function generateStaticParams() {
  return (await getEntries()).map((entry) => ({ slug: entry.slug.split("/") }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = await getEntry(slug);
  return found ? { title: found.entry.title, description: found.entry.description } : {};
}

function Breadcrumbs({ trail, title }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {trail.map((folder) => <span key={folder.slug} className="breadcrumb-step"><span>/</span><Link href={folder.href}>{folder.title}</Link></span>)}
      <span>/</span><span>{title}</span>
    </nav>
  );
}

function FolderList({ folder, items, plain = false }) {
  if (!items.length) return null;
  return (
    <nav className={`document-list${plain ? " document-list-plain" : ""}`} aria-label={`In ${folder.title}`}>
      {items.map((item, index) => (
        <Link className="document-link" href={item.href} key={item.slug}>
          {!plain && <span className="document-number">{item.kind === "folder" ? "▸" : String(index + 1).padStart(2, "0")}</span>}
          <span className="document-copy">
            {!plain && <span className="eyebrow">{item.kind === "folder" ? `Folder · ${item.count} page${item.count === 1 ? "" : "s"}` : item.eyebrow}</span>}
            <strong>{item.title}</strong>
            {item.description && <span>{item.description}</span>}
          </span>
          <span className="document-arrow" aria-hidden="true">↗</span>
        </Link>
      ))}
    </nav>
  );
}

function AiBadge({ entry }) {
  const author = entry.author.toLowerCase();
  if (!author || author === "me" || author === "jason") return null;
  return <p className="ai-badge">Written with {entry.author}</p>;
}

function Pager({ previous, next }) {
  if (!previous && !next) return null;
  return (
    <nav className="pager" aria-label="More in this section">
      {previous ? <Link href={previous.href}><span className="eyebrow">← Previous</span><strong>{previous.title}</strong></Link> : <span />}
      {next ? <Link className="pager-next" href={next.href}><span className="eyebrow">Next →</span><strong>{next.title}</strong></Link> : <span />}
    </nav>
  );
}

// layout: project: the finished piece and its description, then its parts (brainstorming, inspiration, …) as cards.
function ProjectPage({ entry, trail }) {
  const vertical = entry.vertical || !entry.video || Boolean(entry.video.match(/youtube\.com\/shorts\//));
  return (
    <main id="main" className="home project">
      <div className="project-crumbs"><Breadcrumbs trail={trail} title={entry.title} /></div>
      <section className={`film${vertical ? " film-vertical" : ""}`} aria-labelledby="project-title">
        <div className="film-copy">
          {entry.kicker && <p className="kicker">{entry.kicker}</p>}
          <h1 id="project-title">{entry.title}</h1>
          {entry.tagline && <p className="film-tagline">{entry.tagline}</p>}
          <span className="gold-rule" aria-hidden="true" />
          {entry.content.trim()
            ? <div className="film-description"><Markdown doc={entry} /></div>
            : entry.description && <div className="film-description"><p>{entry.description}</p></div>}
          {entry.repos.length > 0 && (
            <div className="resource-buttons film-repos">
              {entry.repos.map((repo) => (
                <a key={repo.href} className="resource-button" href={repo.href} target="_blank" rel="noreferrer">
                  {repo.title === "Repository" ? "GitHub repo" : repo.title} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
        <VideoFrame src={entry.video} title={entry.title} vertical={vertical} />
      </section>
      {entry.chart && (
        <section className="chart" aria-labelledby="chart-title">
          <header className="behind-heading">
            <h2 id="chart-title">{entry.chart.title || "What I knew, learned, and want to learn"}</h2>
            {entry.chart.intro && <p>{entry.chart.intro}</p>}
          </header>
          <div className={`chart-grid chart-grid-${entry.chart.columns.length}`}>
            {entry.chart.columns.map((column, index) => (
              <div className="chart-column" key={index}>
                <h3>{column.title}</h3>
                <ul>{column.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="behind" aria-labelledby="parts-title">
        <header className="behind-heading">
          <h2 id="parts-title">Behind the work</h2>
          <p>How it was made, in {entry.folders.length} parts</p>
        </header>
        <CardGrid items={entry.folders} label="Parts" />
        {entry.docs.length > 0 && <div className="project-docs"><FolderList folder={entry} items={entry.docs} /></div>}
      </section>
    </main>
  );
}

export default async function EntryPage({ params }) {
  const { slug } = await params;
  const found = await getEntry(slug);
  if (!found) notFound();
  const { entry, trail, siblings } = found;
  const section = entry.slug.split("/")[0];

  if (entry.kind === "folder" && entry.layout === "project") {
    return <><SiteHeader current={section} /><ProjectPage entry={entry} trail={trail} /><SiteFooter /></>;
  }

  // A folder's pager walks its sibling folders (week 3 → week 4); a document's walks the documents beside it.
  const parent = trail[trail.length - 1];
  const neighbours = entry.kind === "folder" ? parent?.folders || [] : siblings;
  const position = neighbours.indexOf(neighbours.find((item) => item.slug === entry.slug));
  const previous = position > 0 ? neighbours[position - 1] : null;
  let next = position >= 0 && position < neighbours.length - 1 ? neighbours[position + 1] : null;
  // The last part of something leads on to whatever comes after it: Week 11 to the Midterm, the midterm's Reflection to
  // the Final Projects, each final project's last part to the next project, and the last project's back to the home page.
  if (!next && entry.kind === "folder" && trail.length > 0) {
    const chain = [await getRoot(), ...trail];
    let child = entry;
    for (let i = chain.length - 1; i >= 0 && !next; i--) {
      const folders = chain[i].folders;
      next = folders[folders.findIndex((item) => item.slug === child.slug) + 1] || null;
      child = chain[i];
    }
    next ||= { href: "/", title: "Home" };
  }
  const cards = entry.kind === "folder" && entry.layout === "cards";

  return (
    <>
      <SiteHeader current={section} />
      <main id="main" className={`article-shell${cards ? " article-shell-wide" : ""}`}>
        <Breadcrumbs trail={trail} title={entry.title} />
        <header className="article-heading">
          <AiBadge entry={entry} />
          {entry.eyebrow && <p className="eyebrow">{entry.eyebrow}</p>}
          <h1>{entry.title}</h1>
          {entry.description && <p className="lede">{entry.description}</p>}
          {entry.updated && <p className="updated">Updated {entry.updated}</p>}
        </header>
        <Resources entry={entry} />
        {entry.content.trim() && <article className={`prose colors-${entry.colors}`}><Markdown doc={entry} /></article>}
        <Reflection entry={entry} />
        {entry.kind === "folder" && (cards ? (
          <>
            <CardGrid items={entry.folders} numbering={entry.slug === "weekly" ? "week" : "roman"} label={`In ${entry.title}`} />
            {entry.docs.length > 0 && <FolderList folder={entry} items={entry.docs} plain />}
          </>
        ) : (
          <FolderList folder={entry} items={[...entry.folders, ...entry.docs]} />
        ))}
        <Pager previous={previous} next={next} />
      </main>
      <SiteFooter />
    </>
  );
}
