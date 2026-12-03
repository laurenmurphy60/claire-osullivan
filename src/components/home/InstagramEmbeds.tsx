"use client";

import Script from "next/script";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

/**
 * Instagram's official post embeds (no API, no token, nothing to renew).
 * embed.js swaps each blockquote for an iframe. If the script is blocked,
 * the blockquote stays as a plain "View on Instagram" link.
 *
 * Instagram cards can't render narrower than 326px, so: a swipeable row on
 * mobile, 2 columns from md, 3 from xl (where each column clears 326px).
 */
export function InstagramEmbeds({ posts }: { posts: readonly string[] }) {
  return (
    <>
      <ul
        className="-mx-[var(--gutter)] flex snap-x snap-mandatory items-start gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-3 xl:gap-6"
        aria-label="Recent Instagram posts"
      >
        {posts.map((url, i) => (
          <li key={url} className="w-[min(85vw,360px)] min-w-[326px] shrink-0 snap-start md:w-auto md:min-w-0">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={url}
              data-instgrm-version="14"
              style={{
                background: "#FFF",
                border: 0,
                borderRadius: 3,
                boxShadow: "0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)",
                margin: 0,
                maxWidth: 540,
                minWidth: 326,
                padding: 0,
                width: "100%",
              }}
            >
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="type-label block px-6 py-16 text-center text-ink-950 underline-offset-4 hover:underline"
              >
                View post {i + 1} on Instagram
              </a>
            </blockquote>
          </li>
        ))}
      </ul>
      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        // onReady also runs when returning to the page, so embeds re-render.
        onReady={() => window.instgrm?.Embeds.process()}
      />
    </>
  );
}
