import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Button, Eyebrow, Reveal } from "@/design-system";
import { Photo } from "@/design-system/components/Photo";
import { getContent } from "@/sanity/content";

// Until Claire switches the page on in Sanity, it stays out of the menu and search results.
export async function generateMetadata(): Promise<Metadata> {
  const { about } = await getContent();
  return {
    title: about.header.eyebrow,
    ...(about.visible ? {} : { robots: { index: false, follow: false } }),
  };
}

export default async function AboutPage() {
  const { about } = await getContent();
  const { header, portrait, story, values } = about;
  const [lead, ...paragraphs] = story.paragraphs;

  return (
    <>
      <PageHeader header={header} label="About: lead photograph" placeholder={!about.visible} />

      <section className="tone-light section-y">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-grid">
          <Reveal variant="image" className="lg:col-span-5">
            <Photo
              {...portrait}
              label="Portrait photograph"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5]"
            />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <Eyebrow>{story.eyebrow}</Eyebrow>
            <h2 className="type-display mt-8 text-h2 text-strong">{story.heading}</h2>
            <div className="mt-10 space-y-6 text-lg text-muted">
              {lead ? <p className="type-lead text-fg">{lead}</p> : null}
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-12">
              <Button href="/career" arrow>
                {story.cta}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="tone-dark section-y">
        <div className="container-page">
          <Reveal>
            <Eyebrow>{values.eyebrow}</Eyebrow>
            <h2 className="type-display mt-8 text-h2 text-strong">{values.heading}</h2>
          </Reveal>
          <ol className="mt-20 border-t md:mt-28 border-line/15">
            {values.items.map((v, i) => (
              <Reveal
                as="li"
                key={`${v.title}-${i}`}
                index={i}
                className="grid gap-4 border-b border-line/15 py-12 md:py-14 md:grid-cols-[5rem_1fr_1fr] md:items-baseline md:gap-10"
              >
                <span className="type-label text-accent">0{i + 1}</span>
                <h3 className="type-display text-h3 text-strong">{v.title}</h3>
                <p className="text-lg text-muted">{v.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
