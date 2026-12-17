import { Reveal } from "@/design-system";
import { Photo } from "@/design-system/components/Photo";
import type { Pic } from "@/content/types";

/** Full-bleed cinematic photograph used as a break between sections. */
export function WideImage({ image, label, caption }: { image: Pic; label: string; caption?: string }) {
  return (
    <section aria-label={caption ?? image.alt} className="tone-dark tone-deep">
      <Reveal variant="image">
        <Photo {...image} label={label} className="aspect-[4/5] w-full sm:aspect-[16/9]" />
      </Reveal>
    </section>
  );
}
