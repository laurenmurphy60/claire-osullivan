import { Button } from "@/design-system";
import { getContent } from "@/sanity/content";

export default async function NotFound() {
  const { notFound } = (await getContent()).settings;

  return (
    <section className="tone-dark tone-deep relative flex min-h-[80svh] items-center overflow-hidden pt-header">
      <div className="container-page relative">
        <p className="type-script text-muted">{notFound.script}</p>
        <h1 className="type-display mt-4 text-h1 text-strong">
          {notFound.title} <span className="text-accent">{notFound.titleAccent}</span>
        </h1>
        <div className="mt-10">
          <Button href="/" arrow>
            {notFound.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
