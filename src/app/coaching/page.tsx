import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Coaching } from "@/components/home/Coaching";
import { coaching, images } from "@/content/site";
import { Button, Eyebrow, Reveal } from "@/design-system";

export const metadata: Metadata = { title: "Coaching" };

export default function CoachingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Coaching"
        title={
          <>
            Baseball <span className="text-accent">coaching.</span>
          </>
        }
        intro="1:1, group and team sessions in pitching, hitting and fielding, coached by a professional player."
        image={images.coachingLead}
        placeholder={false}
      />

      {/* Session formats first, so 1:1, groups and teams are clear straight away */}
      <section aria-labelledby="formats-title" className="tone-light section-y">
        <div className="container-page">
          <Reveal>
            <Eyebrow>Sessions</Eyebrow>
            <h2 id="formats-title" className="type-display mt-8 text-h2 text-strong">
              1:1, groups and teams
            </h2>
          </Reveal>
          <ol className="mt-16 grid border-t border-line/15 md:grid-cols-3">
            {coaching.formats.map((f, i) => (
              <Reveal
                as="li"
                key={f.title}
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
              Coaching enquiries
            </Button>
          </div>
        </div>
      </section>

      <Coaching />
    </>
  );
}
