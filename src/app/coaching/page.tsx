import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Coaching } from "@/components/home/Coaching";
import { Button, Eyebrow, Reveal } from "@/design-system";
import { getContent } from "@/sanity/content";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getContent()).coaching.header.eyebrow };
}

export default async function CoachingPage() {
  const { header, formats } = (await getContent()).coaching;

  return (
    <>
      <PageHeader header={header} label="Coaching: lead photograph" />

      {/* Session formats first, so 1:1, groups and teams are clear straight away */}
      <section aria-labelledby="formats-title" className="tone-light section-y">
        <div className="container-page">
          <Reveal>
            <Eyebrow>{formats.eyebrow}</Eyebrow>
            <h2 id="formats-title" className="type-display mt-8 text-h2 text-strong">
              {formats.heading}
            </h2>
          </Reveal>
          <ol className="mt-16 grid border-t border-line/15 md:grid-cols-3">
            {formats.items.map((f, i) => (
              <Reveal
                as="li"
                key={`${f.title}-${i}`}
                index={i}
                className="border-b border-line/15 py-10 md:border-b-0 md:border-l md:px-8 md:py-12 md:first:border-l-0 md:first:pl-0"
              >
                <span className="type-label text-accent">0{i + 1}</span>
                <h3 className="type-display mt-6 text-h3 text-strong">{f.title}</h3>
                <p className="mt-4 text-muted">{f.copy}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-14">
            <Button href="/contact#coaching" size="lg" arrow>
              {formats.cta}
            </Button>
          </div>
        </div>
      </section>

      <Coaching />
    </>
  );
}
