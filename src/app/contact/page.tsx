import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { InstagramIcon, Reveal } from "@/design-system";
import { getContent } from "@/sanity/content";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getContent()).contact.header.eyebrow };
}

export default async function ContactPage() {
  const { settings: site, contact } = await getContent();
  // The ids are the page anchors other links point to (e.g. /contact#coaching).
  const enquiries = [
    { id: "coaching", ...contact.enquiries.coaching },
    { id: "sponsorship", ...contact.enquiries.sponsorship },
    { id: "media", ...contact.enquiries.media },
  ];

  return (
    <>
      <PageHeader header={contact.header} label="Contact: lead photograph" />

      <section className="tone-light section-y">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-grid">
          <ol className="border-t border-line/15 lg:col-span-7">
            {enquiries.map((e, i) => (
              <Reveal
                as="li"
                key={e.id}
                index={i}
                className="scroll-mt-[calc(var(--header-h)+2rem)] border-b border-line/15 py-10 md:py-12"
              >
                <div id={e.id} className="grid gap-4 md:grid-cols-[4rem_1fr]">
                  <span className="type-label pt-3 text-accent">0{i + 1}</span>
                  <div>
                    <h2 className="type-display text-h3 text-strong">{e.title}</h2>
                    <p className="mt-4 max-w-lg text-lg text-muted">{e.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="lg:col-span-4 lg:col-start-9">
            <div className="border-t-2 border-blue-500 pt-8">
              <p className="type-label text-muted">{contact.emailLabel}</p>
              <a
                href={`mailto:${site.contactEmail}`}
                className="type-heading mt-5 block break-all text-xl text-strong transition-colors hover:text-accent"
              >
                <span className="link-draw">{site.contactEmail}</span>
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="type-label mt-10 inline-flex items-center gap-3 text-fg transition-colors hover:text-accent"
              >
                <InstagramIcon /> <span className="link-draw">{site.instagram.handle}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
