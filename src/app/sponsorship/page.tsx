import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Button, Eyebrow, PlaceholderTag, Reveal } from "@/design-system";
import { getContent } from "@/sanity/content";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getContent()).sponsorship.header.eyebrow };
}

export default async function SponsorshipPage() {
  const { settings: site, sponsorship } = await getContent();
  const { header, why, ways, supporters, enquiry } = sponsorship;

  // The enquiry email is a placeholder until confirmed; fall back to the contact page.
  const emailReady = !!site.contactEmail && !site.contactEmail.startsWith("[");
  const enquiryHref = emailReady
    ? `mailto:${site.contactEmail}?subject=${encodeURIComponent(enquiry.subject)}`
    : "/contact#sponsorship";

  return (
    <>
      <PageHeader header={header} label="Sponsorship: lead photograph" />

      {/* Why partner */}
      <section aria-labelledby="why-title" className="tone-light section-y">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-grid">
            <Reveal className="lg:col-span-7">
              <Eyebrow>{why.eyebrow}</Eyebrow>
              <h2 id="why-title" className="type-display mt-8 text-h2 text-strong">
                {why.heading}
              </h2>
            </Reveal>
            <Reveal index={1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <p className="type-lead text-muted">{why.copy}</p>
            </Reveal>
          </div>
          <dl className="mt-20 grid gap-x-grid gap-y-10 md:mt-28 md:grid-cols-3">
            {why.proof.map((p, i) => (
              <Reveal key={`${p.label}-${i}`} index={i} className="flex flex-col-reverse justify-end border-t border-line/15 pt-6">
                <dt className="type-label mt-3 text-muted">{p.label}</dt>
                <dd className={`type-display text-h3 ${i === 0 ? "text-accent" : "text-strong"}`}>{p.stat}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Ways to partner */}
      <section aria-labelledby="ways-title" className="tone-dark section-y">
        <div className="container-page">
          <Reveal>
            <Eyebrow>{ways.eyebrow}</Eyebrow>
            <h2 id="ways-title" className="type-display mt-8 text-h2 text-strong">
              {ways.heading}
            </h2>
          </Reveal>
          <ol className="mt-16 grid border-t border-line/15 md:grid-cols-3">
            {ways.items.map((w, i) => (
              <Reveal
                as="li"
                key={`${w.title}-${i}`}
                index={i}
                className="border-b border-line/15 py-10 md:border-b-0 md:border-l md:px-8 md:py-12 md:first:border-l-0 md:first:pl-0"
              >
                <span className="type-label text-accent">0{i + 1}</span>
                <h3 className="type-heading mt-6 text-h4 text-strong">{w.title}</h3>
                <p className="mt-4 text-muted">{w.copy}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Current sponsors and supporters */}
      {supporters.items.length > 0 && (
        <section aria-labelledby="supporters-title" className="tone-light section-y">
          <div className="container-page">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>{supporters.eyebrow}</Eyebrow>
                <h2 id="supporters-title" className="type-display mt-8 text-h2 text-strong">
                  {supporters.heading}
                </h2>
              </div>
              <p className="max-w-sm text-muted">{supporters.copy}</p>
            </Reveal>
            <ul className="mt-16 grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
              {supporters.items.map((s, i) => {
                // A logo once one is uploaded in Sanity; the name as text until then.
                const tile = s.logo?.src ? (
                  <span className="relative block h-full w-full">
                    <Image
                      src={s.logo.src}
                      alt={s.logo.alt || s.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-contain p-8 md:p-10"
                    />
                  </span>
                ) : (
                  <span className="type-display text-h3 text-strong transition-colors duration-base group-hover:text-accent">
                    {s.name}
                  </span>
                );
                return (
                  <Reveal
                    as="li"
                    key={`${s.name}-${i}`}
                    index={i}
                    className="flex aspect-[3/2] items-center justify-center border border-line/15"
                  >
                    {s.href ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full w-full items-center justify-center"
                      >
                        {tile}
                      </a>
                    ) : (
                      tile
                    )}
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Enquiry */}
      <section id="enquire" aria-labelledby="enquire-title" className="tone-dark section-y scroll-mt-header">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-grid">
          <Reveal className="lg:col-span-7">
            <Eyebrow>{enquiry.eyebrow}</Eyebrow>
            <h2 id="enquire-title" className="type-display mt-8 text-h2 text-strong">
              {enquiry.heading}
            </h2>
          </Reveal>
          <Reveal index={1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="type-lead text-muted">{enquiry.copy}</p>
            <div className="mt-10">
              <Button href={enquiryHref} size="lg" arrow>
                {enquiry.cta}
              </Button>
            </div>
            {!emailReady && (
              <div className="mt-6">
                <PlaceholderTag>Enquiry email to be confirmed</PlaceholderTag>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
