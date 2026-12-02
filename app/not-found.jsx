import Link from "next/link";
import { SiteFooter, SiteHeader } from "./components/Chrome.jsx";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="not-found"><p className="eyebrow">404 / Not found</p><h1>This page isn’t here.</h1><p>It may have moved, or it may not exist yet.</p><Link href="/">Return home →</Link></main>
      <SiteFooter />
    </>
  );
}
