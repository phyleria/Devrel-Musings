import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import pages from "../pages.json";

function sectionFor(pathname) {
  const path = pathname.toLowerCase().replace(/\/$/, "");
  if (path.startsWith("/reads/")) return "/reads";
  const devRelArchive = ["/blog/dx", "/blog/of", "/blog/iteratingdx"];
  return [path, ...(pages[path]?.aliases || [])].some((url) =>
    devRelArchive.includes(url.toLowerCase()),
  )
    ? "/fintech#devrel"
    : "/musings";
}

export default function BlogLayout({ children }) {
  const { pathname } = useLocation();
  const section = sectionFor(pathname);
  const posts = Object.keys(pages).filter(
    (url) => pages[url].article && sectionFor(url) === section,
  );
  const path = pathname.toLowerCase().replace(/\/$/, "");
  const index = posts.findIndex((url) =>
    [url, ...(pages[url].aliases || [])].some((p) => p.toLowerCase() === path),
  );
  const progress = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const update = () => {
      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      progress.current.value = distance > 0 ? window.scrollY / distance : 1;
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      window.prompt("Copy link", window.location.href);
    }
  }

  return (
    <div className="post-page">
      <header className="max-w-5xl mx-auto px-5">
        <nav className="flex items-center justify-between py-4 mb-2">
          <Link to="/" className="text-xl font-bold">
            Me
          </Link>
          <div className="flex gap-6 text-sm text-gray-600">
            <Link to="/fintech" className="hover:text-black">
              Fintech
            </Link>
            <Link to="/Musings" className="hover:text-black">
              Musings
            </Link>
            <Link to="/Music" className="hover:text-black">
              Music
            </Link>
            <Link to="/Reads" className="hover:text-black">
              Reads
            </Link>
          </div>
        </nav>
      </header>
      <main className="reading">
        <progress ref={progress} aria-label="Reading progress" max="1" />
        <div className="tools" data-ui="">
          <Link to={section}>← Back to {section === "/fintech#devrel" ? "DevRel Archives" : "all posts"}</Link>
          <button
            aria-label={copied ? "Copied" : "Copy link"}
            title={copied ? "Copied" : "Copy link"}
            onClick={copyLink}
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path
                d={
                  copied
                    ? "M4 12l5 5L20 6"
                    : "M10 14l4-4M8 11l-3 3a4 4 0 005 6l4-4M16 13l3-3a4 4 0 00-5-6l-4 4"
                }
              />
            </svg>
          </button>
        </div>
        <article>{children}</article>
        <nav className="neighbors" aria-label="More posts">
          {index > 0 && (
            <Link rel="prev" to={posts[index - 1]}>
              ← {pages[posts[index - 1]].title}
            </Link>
          )}
          {index >= 0 && index < posts.length - 1 && (
            <Link rel="next" to={posts[index + 1]}>
              {pages[posts[index + 1]].title} →
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
