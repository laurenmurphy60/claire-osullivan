import Link from "next/link";
import { ArrowIcon, Eyebrow, Reveal } from "@/design-system";
import { Photo } from "@/design-system/components/Photo";
import { getContent } from "@/sanity/content";

export async function NextUp() {
  const { nextUp } = (await getContent()).home;
  const [feature, ...rest] = nextUp.items;
  if (!feature) return null;

  return (
    <section aria-labelledby="nextup-title" className="tone-light section-y">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="02">{nextUp.eyebrow}</Eyebrow>
            <h2 id="nextup-title" className="type-display mt-8 text-h2 text-strong">
              {nextUp.heading}
            </h2>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-x-grid gap-y-20 md:mt-28 lg:grid-cols-12">
          {/* Feature: large image */}
          <Reveal className="lg:col-span-8">
            <Link href={feature.href || "/"} className="group block">
              <Reveal variant="image">
                <Photo
                  {...feature.image}
                  label={`${feature.kind} photograph`}
                  zoom
                  sizes="(min-width: 1024px) 65vw, 100vw"
                  className="aspect-[4/3] lg:aspect-[16/10]"
                />
              </Reveal>
              <div className="mt-8 flex items-start justify-between gap-6">
                <div>
                  <p className="type-label text-accent">{feature.kind}</p>
                  <h3 className="type-display mt-4 text-h3 text-strong">
                    <span className="link-draw">{feature.title}</span>
                  </h3>
                  {feature.meta ? <p className="type-label mt-4 text-muted">{feature.meta}</p> : null}
                  <p className="mt-4 max-w-md text-muted">{feature.copy}</p>
                </div>
                <ArrowIcon className="mt-2 h-6 w-6 shrink-0 text-fg/40 transition-[color,transform] duration-base group-hover:-rotate-45 group-hover:text-accent" />
              </div>
            </Link>
          </Reveal>

          {/* Secondary items, offset down */}
          <div className="flex flex-col gap-14 lg:col-span-4 lg:pt-32">
            {rest.map((item, i) => (
              <Reveal key={`${item.title}-${i}`} index={i + 1}>
                <Link href={item.href || "/"} className="group block">
                  <Photo
                    {...item.image}
                    label={`${item.kind} photograph`}
                    zoom
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="aspect-[3/2]"
                  />
                  <p className="type-label mt-6 text-accent">{item.kind}</p>
                  <h3 className="type-heading mt-3 text-h4 text-strong">
                    <span className="link-draw">{item.title}</span>
                  </h3>
                  <p className="mt-3 text-sm text-muted">{item.copy}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
