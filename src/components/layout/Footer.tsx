import Link from "next/link";
import { InstagramIcon } from "@/design-system";
import { getContent } from "@/sanity/content";
import { Wordmark, type Brand } from "./Wordmark";

const linkClass = "link-draw text-sm text-white/70 transition-colors duration-fast hover:text-white";

export async function Footer({ nav, brand }: { nav: { href: string; label: string }[]; brand: Brand }) {
  const { settings, home } = await getContent();
  const { footer, instagram } = settings;
  const year = new Date().getFullYear();

  const enquiryLinks = [
    { href: "/contact#coaching", label: footer.coachingLink },
    { href: "/sponsorship#enquire", label: footer.sponsorshipLink },
    { href: "/contact#media", label: footer.mediaLink },
    { href: "/contact", label: footer.contactLink },
  ];

  return (
    <footer className="tone-dark tone-deep relative overflow-hidden border-t border-white/10">
      <div className="container-page pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark brand={brand} />
            <p className="mt-5 max-w-xs text-sm text-muted">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="type-label text-muted">{footer.exploreLabel}</h2>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="type-label text-muted">{footer.enquiriesLabel}</h2>
            <ul className="mt-5 space-y-3">
              {enquiryLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="type-label text-muted">{footer.socialLabel}</h2>
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-white/70 transition-colors duration-fast hover:text-blue-400"
            >
              <InstagramIcon className="h-4 w-4" />
              {instagram.handle}
            </a>
          </div>
        </div>
      </div>

      <div className="container-page pb-8">
        <div className="mt-20 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            &copy; {year} {settings.name}. {footer.rights}
          </p>
          <p>{home.hero.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
