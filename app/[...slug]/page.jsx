import Link from "next/link";
import { notFound } from "next/navigation";
import { WALK_DEPTH, getEntries, getEntry, getWalk } from "../../lib/content.mjs";
import { CardGrid, Reflection, Resources, VideoFrame } from "../components/Blocks.jsx";
import { DetourPager } from "../components/Detour.jsx";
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

const roman = (n) => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n - 1] || String(n);

function Breadcrumbs({ trail, title }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {trail.map((folder) => <span key={folder.slug} className="breadcrumb-step"><span>/</span><Link href={folder.href}>{folder.title}</Link></span>)}
      <span>/</span><span>{title}</span>
    </nav>
  );
}

function FolderList({ folder, items, plain = false, noThumbs = false }) {
  if (!items.length) return null;
  const thumbs = !noThumbs && items.some((item) => item.thumb);
  return (
    <nav className={`document-list${plain ? " document-list-plain" : ""}${thumbs ? " document-list-thumbs" : ""}`} aria-label={`In ${folder.title}`}>
      {items.map((item, index) => (
        <Link className="document-link" href={item.href} key={item.slug}>
          {thumbs
            ? <span className="document-thumb">{item.thumb && <img src={item.thumb} alt="" loading="lazy" />}</span>
            : !plain && <span className="document-number">{item.kind === "folder" ? "▸" : String(index + 1).padStart(2, "0")}</span>}
          <span className="document-copy">
            {!plain && (
              <span className="eyebrow">
                {item.kind === "folder" ? `Folder · ${item.count} page${item.count === 1 ? "" : "s"}` : item.eyebrow}
                {item.kind === "doc" && item.minutes >= 3 && ` · ${item.minutes} min read`}
              </span>
            )}
            <strong>{item.title}</strong>
            {item.description && <span>{item.description}</span>}
          </span>
          <span className="document-arrow" aria-hidden="true">↗</span>
        </Link>
      ))}
    </nav>
  );
}

// "The short version" (content/_reading.md): three lines and a picture before a long page, so you can stop there.
function ShortVersion({ entry }) {
  if (!entry.summary.length) return null;
  return (
    <aside className={`short-version${entry.picture ? "" : " short-version-text"}`} aria-label="The short version">
      {entry.picture && <img src={entry.picture} alt="" />}
      <div>
        <p className="eyebrow">The short version · the full page is a {entry.minutes} min read</p>
        <ul>{entry.summary.map((line, index) => <li key={index}>{line}</li>)}</ul>
        <p className="short-credit">Summary written with Claude</p>
      </div>
    </aside>
  );
}

// Everything in a project, one click from its page: each part with all of its pages (and its folders' pages).
function ProjectMap({ entry }) {
  const pages = (folder, depth = 0) => [
    ...folder.folders.flatMap((child) => [{ item: child, depth }, ...pages(child, depth + 1)]),
    ...folder.docs.map((doc) => ({ item: doc, depth })),
  ];
  return (
    <div className="project-map">
      {entry.folders.map((part, index) => (
        <section className="map-part" key={part.slug}>
          <Link className="map-head" href={part.href}>
            {part.thumb && <img src={part.thumb} alt="" loading="lazy" />}
            <span className="map-copy">
              <span className="behind-numeral" aria-hidden="true">{roman(index + 1)}</span>
              <strong>{part.title}</strong>
              {(part.subtitle || part.description) && <span className="behind-summary">{part.subtitle || part.description}</span>}
              {part.status && <span className="behind-status">{part.status}</span>}
            </span>
          </Link>
          {part.count > 0 && (
            <ol className="map-pages">
              {pages(part).map(({ item, depth }) => (
                <li key={item.slug} className={`${depth ? "map-nested" : ""}${item.kind === "folder" ? " map-folder" : ""}`}>
                  <Link href={item.href}>{item.title}</Link>
                  {item.kind === "doc" && item.minutes >= 3 && <span className="map-minutes">{item.minutes} min</span>}
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </div>
  );
}

// Inside a project: where you are. The project, its parts (yours marked), and your place in it.
async function ProjectBar({ slug }) {
  const walk = await getWalk({ all: true });
  const stop = walk.find((item) => item.entry.slug === slug);
  if (!stop?.project || stop.project.slug === slug) return null;
  const project = walk.find((item) => item.entry.slug === stop.project.slug).entry;
  const inside = walk.filter((item) => item.project?.slug === stop.project.slug);
  const position = inside.findIndex((item) => item.entry.slug === slug);
  const part = project.folders.find((folder) => slug === folder.slug || slug.startsWith(`${folder.slug}/`));
  return (
    <nav className="project-bar" aria-label={`In ${project.title}`}>
      <Link className="project-bar-name" href={project.href}>{project.title}</Link>
      <span className="project-bar-parts">
        {project.folders.map((folder) => (
          <Link key={folder.slug} href={folder.href} aria-current={folder === part ? "true" : undefined}>{folder.title}</Link>
        ))}
      </span>
      <span className="project-bar-count">{position} of {inside.length - 1}</span>
    </nav>
  );
}

function AiBadge({ entry }) {
  const author = entry.author.toLowerCase();
  if (!author || author === "me" || author === "jason") return null;
  return <p className="ai-badge">Written with {entry.author}</p>;
}

const home = { entry: { href: "/", title: "Home", description: "" }, section: { slug: "", title: "Home" }, project: null };

// How big a jump the button makes, which sets its look: a step inside the same part (Week 3 → Week 4, Brainstorming →
// Inspiration), a jump to another of the final projects, or a jump to another section (Weekly Work → Midterm).
function jump(from, to) {
  if (from.section.slug !== to.section.slug) return "section";
  if (from.project?.slug !== to.project?.slug) return "project";
  return "step";
}

function PagerLink({ here, there, direction }) {
  const kind = jump(here, there);
  const forward = direction === "next";
  let label = forward ? "Next →" : "← Previous";
  if (kind === "project") {
    label = there.project
      ? `${forward ? "Next" : "← Previous"} final project · ${roman(there.project.index + 1)} of ${roman(there.project.count)}${forward ? " →" : ""}`
      : forward ? `Leaving the final projects →` : `← Back to ${there.entry.title}`;
  }
  if (kind === "section") {
    label = forward
      ? there.entry.href === "/" ? `End of the portfolio · You've finished ${here.section.title}` : `You've finished ${here.section.title} · Next section →`
      : there.entry.href === "/" ? "← Home" : `← Back to ${there.section.title}`;
  }
  const title = kind === "section" && forward && there.entry.href === "/" ? "Back to the home page" : there.entry.title;
  return (
    <Link className={`pager-link pager-${direction} pager-${kind}`} href={there.entry.href} rel={forward ? "next" : "prev"}>
      <span className="eyebrow">{label}</span>
      <strong>{title}</strong>
      {kind === "section" && forward && there.entry.description && <span className="pager-summary">{there.entry.description}</span>}
    </Link>
  );
}

// One path through every page (see getWalk), so Next from Weekly Work reaches every page and ends back home.
async function Pager({ slug }) {
  const walk = await getWalk();
  const index = walk.findIndex((stop) => stop.entry.slug === slug);
  if (index < 0) {
    // Off the walk (a page inside an Inspiration, a Process, …): the only button goes back. To the page it's in, unless
    // you came from a link somewhere else, in which case DetourPager takes you back to that spot instead.
    const parent = (await getWalk({ all: true })).find((stop) => stop.entry.slug === slug.split("/").slice(0, -1).join("/"))?.entry;
    if (!parent) return null;
    return (
      <nav className="pager pager-detour" aria-label="Back">
        <Link className="pager-link pager-back" href={parent.href}>
          <span className="eyebrow">← Back to</span>
          <strong>{parent.title}</strong>
        </Link>
      </nav>
    );
  }
  const here = walk[index];
  const previous = walk[index - 1] || home;
  const next = walk[index + 1] || home;
  return (
    <nav className="pager" aria-label="Previous and next page">
      <PagerLink here={here} there={previous} direction="previous" />
      <PagerLink here={here} there={next} direction="next" />
    </nav>
  );
}

// layout: project: the finished piece and its description, then its parts (brainstorming, inspiration, …) as cards.
function ProjectPage({ entry, trail }) {
  const videos = entry.videos.length ? entry.videos : [entry.video];
  const vertical = entry.vertical || videos.some((video) => !video || /youtube\.com\/shorts\//.test(video));
  return (
    <main id="main" className="home project">
      <div className="project-crumbs"><Breadcrumbs trail={trail} title={entry.title} /></div>
      <section className={`film${vertical ? " film-vertical" : ""}${videos.length > 1 ? " film-two" : ""}`} aria-labelledby="project-title">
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
        {videos.length > 1 ? (
          <div className="film-pair">
            {videos.map((video, index) => <VideoFrame key={video} src={video} title={`${entry.title}: video ${index + 1}`} vertical={vertical} />)}
          </div>
        ) : <VideoFrame src={videos[0]} title={entry.title} vertical={vertical} />}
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
      {entry.picture && (
        <figure className="project-picture">
          <img src={entry.picture} alt={entry.pictureCaption} />
          {entry.pictureCaption && <figcaption>{entry.pictureCaption}</figcaption>}
        </figure>
      )}
      <section className="behind" aria-labelledby="parts-title">
        <header className="behind-heading">
          <h2 id="parts-title">Behind the work</h2>
          <p>How it was made, in {entry.folders.length} parts. Every page is one click away</p>
        </header>
        <ProjectMap entry={entry} />
        {entry.docs.length > 0 && <div className="project-docs"><FolderList folder={entry} items={entry.docs} /></div>}
      </section>
      <div className="project-pager"><DetourPager offWalk={entry.slug.split("/").length > WALK_DEPTH}><Pager slug={entry.slug} /></DetourPager></div>
    </main>
  );
}

export default async function EntryPage({ params }) {
  const { slug } = await params;
  const found = await getEntry(slug);
  if (!found) notFound();
  const { entry, trail } = found;
  const section = entry.slug.split("/")[0];

  if (entry.kind === "folder" && entry.layout === "project") {
    return <><SiteHeader current={section} /><ProjectPage entry={entry} trail={trail} /><SiteFooter /></>;
  }

  const cards = entry.kind === "folder" && entry.layout === "cards";

  return (
    <>
      <SiteHeader current={section} />
      <ProjectBar slug={entry.slug} />
      <main id="main" className={`article-shell${cards ? " article-shell-wide" : ""}`}>
        <Breadcrumbs trail={trail} title={entry.title} />
        <header className="article-heading">
          <AiBadge entry={entry} />
          {entry.eyebrow && <p className="eyebrow">{entry.eyebrow}</p>}
          <h1>{entry.title}</h1>
          {entry.description && <p className="lede">{entry.description}</p>}
          {entry.updated && <p className="updated">Updated {entry.updated}</p>}
        </header>
        <ShortVersion entry={entry} />
        <Resources entry={entry} />
        {entry.content.trim() && <article className={`prose colors-${entry.colors}`}><Markdown doc={entry} /></article>}
        <Reflection entry={entry} />
        {entry.kind === "folder" && (cards ? (
          <>
            <CardGrid items={entry.folders} numbering={entry.slug === "weekly" ? "week" : "roman"} label={`In ${entry.title}`} />
            {entry.docs.length > 0 && <FolderList folder={entry} items={entry.docs} plain noThumbs />}
          </>
        ) : (
          <FolderList folder={entry} items={[...entry.folders, ...entry.docs]} />
        ))}
        <DetourPager offWalk={entry.slug.split("/").length > WALK_DEPTH}><Pager slug={entry.slug} /></DetourPager>
      </main>
      <SiteFooter />
    </>
  );
}
