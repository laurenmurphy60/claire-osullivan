import { Button, Eyebrow, InstagramIcon, Reveal } from "@/design-system";
import { getContent } from "@/sanity/content";
import { InstagramEmbeds } from "./InstagramEmbeds";

export async function Social({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const content = await getContent();
  const site = content.settings;
  const social = content.home.social;

  return (
    <section
      aria-labelledby="social-title"
      className={`${tone === "light" ? "tone-light" : "tone-dark tone-deep"} section-y relative overflow-hidden`}
    >
      <div className="container-page relative">
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-grid">
          <div className="max-w-2xl">
            <Eyebrow index="02">{social.eyebrow}</Eyebrow>
            <h2 id="social-title" className="type-display mt-8 text-h2 text-strong">
              {/* The full stop is drawn in the accent colour. */}
              {social.heading.replace(/\.$/, "")}
              <span aria-hidden="true" className="text-blue-500">.</span>
            </h2>
            <p className="type-lead mt-10 text-muted">{social.copy}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:shrink-0">
            <Button href={site.instagram.url} size="lg">
              <span className="inline-flex items-center gap-3">
                <InstagramIcon className="h-5 w-5" />
                {social.cta}
              </span>
            </Button>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="type-label link-draw pb-1 text-fg transition-colors hover:text-accent"
            >
              {site.instagram.handle}
            </a>
          </div>
        </Reveal>

        {social.posts.length > 0 && (
          <Reveal className="mt-14 lg:mt-20">
            <InstagramEmbeds posts={social.posts.filter(Boolean)} />
          </Reveal>
        )}
      </div>
    </section>
  );
}
