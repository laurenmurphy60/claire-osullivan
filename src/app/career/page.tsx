import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Experience } from "@/components/home/Experience";
import { ArrowIcon, Eyebrow, Reveal } from "@/design-system";
import { getContent } from "@/sanity/content";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getContent()).career.header.eyebrow };
}

export default async function CareerPage() {
  const { header, timeline, highlights, media } = (await getContent()).career;

  return (
    <>
      <PageHeader header={header} label="Career: lead photograph" />

      <Experience />

      {/* Timeline */}
      <section aria-labelledby="timeline-title" className="tone-dark section-y">
        <div className="container-page">
          <Reveal>
            <Eyebrow>{timeline.eyebrow}</Eyebrow>
            <h2 id="timeline-title" className="type-display mt-8 text-h2 text-strong">
              {timeline.heading}
            </h2>
          </Reveal>
          <ol className="mt-20 border-t md:mt-28 border-line/15">
            {timeline.items.map((t, i) => (
              <Reveal
                as="li"
                key={`${t.title}-${t.start}-${i}`}
                index={i}
                className="grid gap-4 border-b border-line/15 py-12 md:py-14 md:grid-cols-[12rem_12rem_1fr] md:items-baseline md:gap-10"
              >
                <div>
                  <span className="type-display block text-h3 text-strong">{t.start}</span>
                  {t.end ? <span className="type-label mt-2 block text-muted">to {t.end}</span> : null}
                </div>
                <span className="type-label text-accent">{t.place}</span>
                <div>
                  <h3 className="type-heading text-h4 text-strong">{t.title}</h3>
                  {t.copy ? <p className="mt-3 text-muted">{t.copy}</p> : null}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Highlights */}
      <section aria-labelledby="highlights-title" className="tone-light section-y">
        <div className="container-page">
          <Reveal>
            <Eyebrow>{highlights.eyebrow}</Eyebrow>
            <h2 id="highlights-title" className="type-display mt-8 text-h2 text-strong">
              {highlights.heading}
            </h2>
          </Reveal>
          <ul className="mt-20 grid gap-x-grid gap-y-14 sm:grid-cols-2 md:mt-28 lg:grid-cols-3">
            {highlights.items.map((h, i) => (
              <Reveal as="li" key={`${h.stat}-${h.title}-${i}`} index={i % 3} className="border-t border-line/15 pt-8">
                <p className={`type-display text-h3 ${i === 0 ? "text-accent" : "text-strong"}`}>{h.stat}</p>
                <h3 className="mt-4 text-lg text-strong">{h.title}</h3>
                <p className="type-label mt-3 text-muted">{h.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Media */}
      <section id="media" aria-labelledby="media-title" className="tone-dark section-y scroll-mt-header">
        <div className="container-page">
          <Reveal>
            <Eyebrow>{media.eyebrow}</Eyebrow>
            <h2 id="media-title" className="type-display mt-8 text-h2 text-strong">
              {media.heading}
            </h2>
          </Reveal>
          <ul className="mt-20 grid gap-x-grid gap-y-16 md:mt-28 md:grid-cols-2 lg:grid-cols-3">
            {media.items.map((m, i) => (
              <Reveal as="li" key={`${m.href}-${i}`} index={i % 3}>
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col border-t border-line/15 pt-8"
                >
                  <p className="type-label text-accent">{m.kind}</p>
                  <h3 className="type-heading mt-4 text-xl text-strong">
                    <span className="link-draw">{m.title}</span>
                  </h3>
                  <p className="type-label mt-4 text-muted">
                    {m.date ? `${m.source} · ${m.date}` : m.source}
                  </p>
                  <p className="mt-4 text-muted">{m.copy}</p>
                  <span className="mt-auto flex items-center gap-3 pt-8 type-label text-fg/60 transition-colors duration-base group-hover:text-accent">
                    {media.linkLabel}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowIcon className="h-5 w-5 transition-transform duration-base group-hover:-rotate-45" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
