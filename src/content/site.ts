/*
 * Site content.
 *
 * Copy lives here, not in components. Anything wrapped in [square brackets]
 * or flagged `placeholder: true` is unverified dummy content. Replace it
 * before launch. Do not add career facts, stats, teams or sponsors here
 * until Claire has confirmed them.
 */

export const site = {
  name: "Claire O'Sullivan",
  shortName: "C. O'Sullivan",
  number: "18", // visible on the supplied hero photograph
  description:
    "The official home of professional baseball player Claire O'Sullivan. Competitor, coach, always working towards the next level.",
  instagram: {
    handle: "@claire.osullivan18",
    url: "https://www.instagram.com/claire.osullivan18/",
  },
  contactEmail: "claire.osullivan18@hotmail.com",
};

export const nav = [
  { href: "/", label: "Home" },
  // About is hidden for now: the page still exists at /about but is unlinked and not indexed.
  { href: "/career", label: "Career" },
  { href: "/coaching", label: "Coaching" },
  { href: "/sponsorship", label: "Sponsorship" },
  { href: "/contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Professional baseball player",
  firstName: "Claire",
  lastName: "O'Sullivan",
  tagline: "Set the standard.",
  // Alternatives from the brief:
  // "Different game. Same drive."
  // "Built for the big moments."
  copy: "Professional baseball player. Competitor. Coach. Always working towards the next level.",
  primaryCta: { label: "Explore my journey", href: "/career" },
  secondaryCta: { label: "Coaching enquiries", href: "/contact#coaching" },
  image: {
    src: "/images/claire-osullivan-hero.jpg",
    alt: "Claire O'Sullivan pitching in her blue number 18 uniform",
    // Tailwind object-position classes (mobile, then large screens), tuned so
    // Claire's face stays clear of the headline. Must be literal class names.
    objectPositionClass: "object-[48%_30%] lg:object-[62%_35%]",
  },
};

export const experience = {
  eyebrow: "On the field",
  heading: "Professional experience",
  copy: "Experience competing in professional baseball environments in the United States and Japan. Different leagues, different cultures, the same standard every time she takes the mound.",
  regions: [
    { name: "USA", detail: "New York Heights · WPBL" },
    { name: "Japan", detail: "Zenko Beams · Kyushu Honeys" },
  ],
  stats: [
    { value: "3", label: "Countries played" },
    { value: "3×", label: "Women's World Cups" },
    { value: "4×", label: "National titles" },
  ],
};

/*
 * Career content, as supplied by Claire (Dec 2026). Newest first.
 * `copy` is optional: leave it empty rather than guess.
 */
export const timeline = [
  {
    start: "2026",
    end: "Present",
    place: "United States",
    title: "New York Heights",
    copy: "Women's Professional Baseball League (WPBL). One of the first Australians signed to play in the league.",
  },
  {
    start: "2025",
    end: "Present",
    place: "Japan",
    title: "Zenko Beams",
    copy: "Japanese national championship winner.",
  },
  { start: "2023", end: "2024", place: "Japan", title: "Kyushu Honeys", copy: "" },
  {
    start: "2020",
    end: "Present",
    place: "Australia",
    title: "Eastern Suburbs Dolphins",
    copy: "Eight-time club MVP.",
  },
  { start: "2012", end: "2024", place: "Australia", title: "Woy Woy Wolves Baseball Club", copy: "" },
  { start: "2011", end: "2020", place: "Australia", title: "Greenway Giants Baseball Club", copy: "" },
];

// Ordered by prestige: international and professional first, then national, state and club.
export const highlights = [
  {
    stat: "WPBL",
    title: "One of the first Australians signed to the Women's Professional Baseball League",
    detail: "New York Heights, USA",
  },
  { stat: "3×", title: "Women's World Cup", detail: "Australian team member" },
  { stat: "2010", title: "Australian Women's Baseball Squad", detail: "Squad member since 2010" },
  { stat: "1×", title: "Japanese national champion", detail: "Zenko Beams" },
  { stat: "3×", title: "Australian national champion", detail: "Australian National Championship" },
  { stat: "MVP", title: "Australian National Championship", detail: "Most valuable player" },
  { stat: "1×", title: "Australian National Championship hitting award", detail: "Australian National Championship" },
  { stat: "MVP", title: "U18 Australian Girls team", detail: "Most valuable player" },
  {
    stat: "4×",
    title: "NSW Women's Baseball League awards",
    detail: "MVP, hitting award and shortstop of the year",
  },
  { stat: "8×", title: "Eastern Suburbs Dolphins MVP", detail: "Club most valuable player" },
];

export const media = [
  {
    kind: "Article",
    source: "Nine.com.au",
    date: "August 2026",
    title: "Australians drop everything to join first women's professional baseball league",
    copy: "Claire is among the Australians featured on joining the new professional league in the United States.",
    href: "https://www.nine.com.au/sport/news-womens-professional-baseball-league-usa-australian-players-interview-exclusive-20260819-p60pv0.html",
  },
  {
    kind: "Podcast",
    source: "Women's Baseball: The Inside Pitch",
    date: "Season 6, Episode 4",
    title: "Claire O'Sullivan",
    copy: "Claire talks growing up in regional NSW, her national team debut and comeback, and playing in Japan with the Kyushu Honeys.",
    href: "https://www.womensbaseball.me/blog/podcast-szn6-ep4-claire-osullivan",
  },
  {
    kind: "Article",
    source: "Baseball.com.au",
    date: "July 2025",
    title: "O'Sullivan sisters, Elodie & Claire, sign on to play in Japan",
    copy: "Claire and her sister Elodie sign with different Japanese clubs ahead of the 2025 All Japan Women's Baseball Championship.",
    href: "https://baseball.com.au/news/osullivanjapn/",
  },
  {
    kind: "Article",
    source: "Baseball NSW",
    date: "2025",
    title: "Claire and Elodie O'Sullivan to compete in Japan Women's Baseball Championship",
    copy: "Baseball NSW on the sisters heading to Japan's national women's championship.",
    href: "https://www.baseballnsw.com.au/news/claire-elodie-osullivan-compete-japan-womens-baseball-championship/",
  },
  {
    kind: "Video",
    source: "Facebook",
    date: "",
    title: "Video reel",
    copy: "Watch the reel on Facebook.",
    href: "https://www.facebook.com/reel/1046703338183881",
  },
];

export const coaching = {
  eyebrow: "Coaching",
  heading: "Specialised. Personal. Results-driven.",
  copy: "1:1, group and team coaching built around the players in front of her. Lessons drawn from professional dugouts in America and Japan, broken down so they actually stick.",
  formats: [
    {
      title: "1:1",
      copy: "Private sessions built entirely around one player: their position, their level and what they want to work on.",
    },
    {
      title: "Groups",
      copy: "Small-group sessions where players train together on a shared focus, from fundamentals to game situations.",
    },
    {
      title: "Teams",
      copy: "Sessions for whole teams and clubs, covering pitching, hitting and fielding as a squad.",
    },
  ],
  cta: { label: "Book a session", href: "/contact#coaching" },
  disciplines: [
    {
      number: "01",
      name: "Pitching",
      copy: "Develop mechanics, build velocity and improve control.",
    },
    {
      number: "02",
      name: "Hitting",
      copy: "Improve technique, create better contact and build consistency.",
    },
    {
      number: "03",
      name: "Fielding",
      copy: "Sharpen footwork, reaction time and game awareness.",
    },
  ],
  pillars: [
    "Technique and performance",
    "Mental approach",
    "Game awareness",
    "Personal development",
  ],
};

export const nextUp = {
  eyebrow: "What's next",
  heading: "On deck",
  items: [
    {
      kind: "Upcoming competition",
      title: "[Competition name]",
      meta: "[Date] · [Location]",
      copy: "Details to be announced. Follow along on Instagram for the latest.",
      href: "/career",
      feature: true,
    },
    {
      kind: "Featured media",
      title: "Australians drop everything to join first women's professional baseball league",
      meta: "Nine.com.au · August 2026",
      copy: "Claire is among the Australians featured on joining the new professional league in the United States.",
      href: "/career#media",
    },
    {
      kind: "Partnerships",
      title: "[Sponsor announcement]",
      meta: "Partnership",
      copy: "Placeholder for a sponsorship or brand partnership announcement.",
      href: "/sponsorship",
    },
  ],
};

export const sponsorship = {
  heading: "Back the journey.",
  copy: "Claire is one of the first Australians signed to the Women's Professional Baseball League, with a career spanning Australia, Japan and the United States. Partners help her compete at the highest level and grow the women's game along the way.",
  proof: [
    { stat: "WPBL", label: "One of the first Australians signed" },
    { stat: "3×", label: "Women's World Cup, Australian team" },
    { stat: "3", label: "Countries played: Australia, Japan, USA" },
  ],
  ways: [
    { title: "Sponsorship", copy: "Support Claire's season, travel and competition across three countries." },
    { title: "Equipment & apparel", copy: "Gear, footwear and training equipment used on the field and in coaching sessions." },
    { title: "Brand partnerships", copy: "Content, appearances and collaborations with brands that share her drive." },
  ],
  supportersCopy: "Thank you to the partners backing Claire's career.",
  // Name shown as text until a logo is supplied. Add `href` to link it.
  supporters: [{ name: "4D", href: "" }],
  enquiry: {
    heading: "Become a sponsor",
    copy: "Interested in partnering with Claire? Send a short note about your brand and what you have in mind, and she'll come back to you.",
    cta: "Enquire about sponsorship",
    subject: "Sponsorship enquiry",
  },
};

export const social = {
  heading: "Follow the journey.",
  copy: "From the field to the moments in between. Follow along for baseball, training, competition and everything that comes with the game.",
  cta: "Follow on Instagram",
  // Hand-picked posts shown as official Instagram embeds (Home page).
  // To swap one: copy the post's link (Share > Copy link), drop everything
  // from "?" onwards, and paste it here. Posts must stay public.
  posts: [
    "https://www.instagram.com/p/Df3flafCGXv/",
    "https://www.instagram.com/p/Dda7LKCEx9M/",
    "https://www.instagram.com/reel/DfjcFRpu167/",
    "https://www.instagram.com/reel/DgeQfqduAAV/",
    "https://www.instagram.com/reel/DgUbEbXTX1e/",
    "https://www.instagram.com/p/DgDvSYYk8x-/",
  ],
};

export const enquiries = [
  {
    id: "coaching",
    title: "Coaching enquiries",
    copy: "1:1, group and team sessions in pitching, hitting and fielding. Tell Claire about the player or team, their level and what they want to work on.",
  },
  {
    id: "sponsorship",
    title: "Sponsorship & partnerships",
    copy: "Brand partnerships, equipment and sponsorship opportunities.",
  },
  {
    id: "media",
    title: "Media",
    copy: "Interviews, features, appearances and speaking.",
  },
] as const;

/*
 * Photography slots. Drop each file into /public at its path and it replaces
 * the labelled placeholder automatically (checked at build time). Alt text
 * describes the intended shot; update it to match the real photograph.
 */
export const images = {
  homeWide: {
    src: "/images/home-wide.jpg",
    alt: "Claire O'Sullivan in her leg kick on the mound",
    label: "Full-width action photograph",
    objectPosition: "48% 35%",
  },
  coaching: {
    src: "/images/coaching.jpg",
    alt: "Claire O'Sullivan driving through a swing at the plate",
    label: "Coaching photograph (portrait)",
    objectPosition: "55% 40%",
  },
  nextUp: [
    { src: "/images/next-up-competition.jpg", alt: "Claire O'Sullivan batting in front of the dugout", label: "Competition photograph", objectPosition: "45% 45%" },
    { src: "/images/next-up-media.jpg", alt: "Featured media", label: "Media photograph" },
    { src: "/images/next-up-partnership.jpg", alt: "Partnership announcement", label: "Partnership photograph" },
  ],
  aboutLead: { src: "/images/about-lead.jpg", alt: "Claire O'Sullivan", label: "About: lead photograph" },
  aboutPortrait: { src: "/images/about-portrait.jpg", alt: "Portrait of Claire O'Sullivan", label: "Portrait photograph" },
  careerLead: { src: "/images/career-lead.jpg", alt: "Claire O'Sullivan pitching in competition", label: "Career: lead photograph" },
  coachingLead: { src: "/images/coaching-lead.jpg", alt: "Claire O'Sullivan during a coaching session", label: "Coaching: lead photograph" },
  contactLead: { src: "/images/contact-lead.jpg", alt: "Claire O'Sullivan", label: "Contact: lead photograph" },
  sponsorshipLead: { src: "/images/sponsorship-lead.jpg", alt: "Claire O'Sullivan in competition", label: "Sponsorship: lead photograph" },
};
