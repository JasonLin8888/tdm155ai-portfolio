import { getHome, getRoot, sections, site } from "../lib/content.mjs";
import { CardGrid } from "./components/Blocks.jsx";
import { SiteFooter, SiteHeader } from "./components/Chrome.jsx";
import Markdown from "./components/Markdown.jsx";

export default async function Home() {
  const [home, root] = await Promise.all([getHome(), getRoot()]);
  const boxes = sections
    .map((section) => root.folders.find((folder) => folder.slug === section.slug))
    .filter(Boolean)
    .map((folder, index) => ({ ...folder, title: sections[index].title }));

  return (
    <>
      <SiteHeader />
      <main id="main" className="home">
        <section className="portfolio-hero" aria-labelledby="site-title">
          <p className="kicker">{home.kicker || site.term}</p>
          <h1 id="site-title">{home.title}</h1>
          {home.tagline && <p className="film-tagline">{home.tagline}</p>}
          <span className="gold-rule" aria-hidden="true" />
          {home.content.trim() && <div className="film-description"><Markdown doc={home} /></div>}
        </section>

        <section className="behind" aria-labelledby="sections-title">
          <header className="behind-heading">
            <h2 id="sections-title">The portfolio</h2>
            <p>A semester of making, in three parts</p>
          </header>
          <CardGrid items={boxes} label="Sections" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
