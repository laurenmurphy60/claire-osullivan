/*
 * Shape of the site's content. Mirrors the Sanity schema in /studio/schemaTypes:
 * one type per Sanity document. Change both together.
 */

/** A photograph: a Sanity CDN URL, or a path under /public (the original photos). */
export type Pic = { src?: string; alt: string; objectPosition?: string };

export type PageHeaderContent = {
  eyebrow: string;
  title: string;
  /** Words after the title, shown in the accent colour. */
  titleAccent: string;
  intro: string;
  image?: Pic;
};

export type Settings = {
  name: string;
  titleSuffix: string;
  description: string;
  instagram: { handle: string; url: string };
  contactEmail: string;
  nav: { home: string; about: string; career: string; coaching: string; sponsorship: string; contact: string };
  headerCta: string;
  footer: {
    tagline: string;
    exploreLabel: string;
    enquiriesLabel: string;
    socialLabel: string;
    coachingLink: string;
    sponsorshipLink: string;
    mediaLink: string;
    contactLink: string;
    rights: string;
  };
  notFound: { script: string; title: string; titleAccent: string; button: string };
};

export type HomePage = {
  hero: {
    eyebrow: string;
    firstName: string;
    lastName: string;
    tagline: string;
    copy: string;
    ctaLabel: string;
    image: Pic;
  };
  showExperience: boolean;
  wideImage: { show: boolean; image: Pic };
  nextUp: {
    show: boolean;
    eyebrow: string;
    heading: string;
    items: { kind: string; title: string; meta: string; copy: string; href: string; image: Pic }[];
  };
  social: { eyebrow: string; heading: string; copy: string; cta: string; posts: string[] };
};

export type CareerPage = {
  header: PageHeaderContent;
  experience: {
    eyebrow: string;
    heading: string;
    copy: string;
    regions: { name: string; detail: string }[];
    statsLabel: string;
    stats: { value: string; label: string }[];
  };
  timeline: {
    eyebrow: string;
    heading: string;
    items: { start: string; end: string; place: string; title: string; copy: string }[];
  };
  highlights: { eyebrow: string; heading: string; items: { stat: string; title: string; detail: string }[] };
  media: {
    eyebrow: string;
    heading: string;
    linkLabel: string;
    items: { kind: string; source: string; date: string; title: string; copy: string; href: string }[];
  };
};

export type CoachingPage = {
  header: PageHeaderContent;
  formats: { eyebrow: string; heading: string; items: { title: string; copy: string }[]; cta: string };
  /** The coaching section shown on Home and at the foot of the Coaching page. */
  teaser: {
    eyebrow: string;
    heading: string;
    copy: string;
    image: Pic;
    disciplines: { name: string; copy: string }[];
    pillars: string[];
    cta: string;
  };
};

export type SponsorshipPage = {
  header: PageHeaderContent;
  why: { eyebrow: string; heading: string; copy: string; proof: { stat: string; label: string }[] };
  ways: { eyebrow: string; heading: string; items: { title: string; copy: string }[] };
  supporters: {
    eyebrow: string;
    heading: string;
    copy: string;
    items: { name: string; href: string; logo?: Pic }[];
  };
  enquiry: { eyebrow: string; heading: string; copy: string; cta: string; subject: string };
};

type Enquiry = { title: string; copy: string };
export type ContactPage = {
  header: PageHeaderContent;
  enquiries: { coaching: Enquiry; sponsorship: Enquiry; media: Enquiry };
  emailLabel: string;
};

export type AboutPage = {
  visible: boolean;
  header: PageHeaderContent;
  portrait: Pic;
  story: { eyebrow: string; heading: string; paragraphs: string[]; cta: string };
  values: { eyebrow: string; heading: string; items: { title: string; copy: string }[] };
};

export type Content = {
  settings: Settings;
  home: HomePage;
  career: CareerPage;
  coaching: CoachingPage;
  sponsorship: SponsorshipPage;
  contact: ContactPage;
  about: AboutPage;
};
