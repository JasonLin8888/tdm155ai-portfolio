"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Side trips. Opening a page from a link inside another page's writing or its list of pages (say a reference from
// halfway down the Process page) is a side trip, not a step along the walk-through: that page's only button is
// "Back to Process", and it takes you back to the exact spot you left. Trips can nest (Process → Decisions → a step),
// and each Back returns one level. Kept per browser tab in sessionStorage, so it survives reloads but not new tabs.

const TRIPS = "detour-trips";
const RESTORE = "detour-restore";
// Links that start a side trip: in the page's writing, and in a folder page's list of its pages.
const STARTS = "main .prose a[href], main .document-list a[href]";

const clean = (path) => {
  try {
    return decodeURI(path).replace(/\/+$/, "") || "/";
  } catch {
    return path.replace(/\/+$/, "") || "/";
  }
};

function read(key, fallback) {
  try {
    return JSON.parse(sessionStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

// The trips that still lead to this page. Coming back to a page you left (with Back, or the browser's back button)
// closes the trips taken from it; landing somewhere unrelated (the header, a breadcrumb) forgets them all.
function tripsFor(path) {
  let trips = read(TRIPS, []);
  while (trips.length && trips[trips.length - 1].to !== path && trips[trips.length - 1].from === path) trips = trips.slice(0, -1);
  if (trips.length && trips[trips.length - 1].to !== path) trips = [];
  write(TRIPS, trips);
  return trips;
}

// Mounted once on every page: records where you were when you open a side trip, and puts you back there on return.
export function DetourTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const here = clean(pathname);
    tripsFor(here);

    const restore = read(RESTORE, null);
    if (restore && restore.path === here) {
      write(RESTORE, null);
      // Reopen the folded sections that were open, so the spot is where it was.
      for (const id of restore.open || []) document.getElementById(id)?.setAttribute("open", "");
      // Pictures above the spot can still be loading and push it down, so settle the scroll a few times, and stop if
      // you start scrolling yourself.
      let moved = false;
      const stop = () => { moved = true; };
      window.addEventListener("wheel", stop, { once: true, passive: true });
      window.addEventListener("touchmove", stop, { once: true, passive: true });
      const timers = [0, 80, 250, 600, 1200].map((delay) => setTimeout(() => { if (!moved) window.scrollTo(0, restore.y); }, delay));
      return () => { timers.forEach(clearTimeout); window.removeEventListener("wheel", stop); window.removeEventListener("touchmove", stop); };
    }
  }, [pathname]);

  // A link to a section folded away (from "On this page", or an address with #section) opens it first.
  useEffect(() => {
    const reveal = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      const fold = target?.closest("details");
      if (fold && !fold.open) {
        fold.open = true;
        target.scrollIntoView();
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [pathname]);

  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.(STARTS);
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname.startsWith("/media/")) return;
      const from = clean(window.location.pathname);
      const to = clean(url.pathname);
      if (to === from) return;
      const title = document.querySelector("main h1")?.textContent?.trim() || "the last page";
      const open = [...document.querySelectorAll("details[open][id]")].map((item) => item.id);
      write(TRIPS, [...tripsFor(from), { from, to, y: window.scrollY, title, open }]);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

// Wraps the page's buttons. Pages on the walk always keep Previous / Next, however you got there. A page off the walk
// shows one Back button: to the exact spot you came from, if you came by a link, else (the server's) to its parent.
export function DetourPager({ offWalk = false, children }) {
  const pathname = usePathname();
  const [trip, setTrip] = useState(null);

  useEffect(() => {
    const trips = tripsFor(clean(pathname));
    setTrip(trips[trips.length - 1] || null);
  }, [pathname]);

  if (!offWalk || !trip) return children;
  return (
    <nav className="pager pager-detour" aria-label="Back to where you were">
      <a
        className="pager-link pager-back"
        href={trip.from}
        onClick={() => write(RESTORE, { path: trip.from, y: trip.y, open: trip.open })}
      >
        <span className="eyebrow">← Back to where you were</span>
        <strong>{trip.title}</strong>
      </a>
    </nav>
  );
}
