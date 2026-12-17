/*
 * Default content.
 *
 * Claire edits the live copy in Sanity Studio. This file is the safety net:
 * the site falls back to it if Sanity can't be reached or a page hasn't been
 * created there yet, and `npm run seed` turns it into the Studio's starting
 * content (studio/seed/content.ndjson).
 *
 * Photos are not stored in Sanity until Claire uploads one; until then each
 * slot uses the original file under /public/images.
 */
import type { Content } from "./types";

export const defaults: Content = {
  settings: {
    name: "Claire O'Sullivan",
    titleSuffix: "Professional Baseball Player",
    description:
      "The official home of professional baseball player Claire O'Sullivan. Competitor, coach, always working towards the next level.",
    instagram: {
      handle: "@claire.osullivan18",
      url: "https://www.instagram.com/claire.osullivan18/",
    },
    contactEmail: "claire.osullivan18@hotmail.com",
    nav: {
      home: "Home",
      about: "About",
      career: "Career",
      coaching: "Coaching",
      sponsorship: "Sponsorship",
      contact: "Contact",
    },
    headerCta: "Get in touch",
    footer: {
      tagline: "Professional baseball player. Competitor. Coach.",
      exploreLabel: "Explore",
      enquiriesLabel: "Enquiries",
      socialLabel: "Social",
      coachingLink: "Coaching enquiries",
      sponsorshipLink: "Sponsorship enquiries",
      mediaLink: "Media",
      contactLink: "Contact",
      rights: "All rights reserved.",
    },
    notFound: {
      script: "Swing and a miss.",
      title: "Page",
      titleAccent: "not found",
      button: "Back to home",
    },
  },

  home: {
    hero: {
      eyebrow: "Professional baseball player",
      firstName: "Claire",
      lastName: "O'Sullivan",
      tagline: "Set the standard.",
      copy: "Professional baseball player. Competitor. Coach. Always working towards the next level.",
      ctaLabel: "Coaching enquiries",
      image: {
        src: "/images/claire-osullivan-hero.jpg",
        alt: "Claire O'Sullivan pitching in her blue number 18 uniform",
      },
    },
    showExperience: false,
    wideImage: {
      show: false,
      image: {
        src: "/images/home-wide.jpg",
        alt: "Claire O'Sullivan in her leg kick on the mound",
        objectPosition: "48% 35%",
      },
    },
    nextUp: {
      show: false,
      eyebrow: "What's next",
      heading: "On deck",
      items: [
        {
          kind: "Upcoming competition",
          title: "[Competition name]",
          meta: "[Date] · [Location]",
          copy: "Details to be announced. Follow along on Instagram for the latest.",
          href: "/career",
          image: {
            src: "/images/next-up-competition.jpg",
            alt: "Claire O'Sullivan batting in front of the dugout",
            objectPosition: "45% 45%",
          },
        },
        {
          kind: "Featured media",
          title: "Australians drop everything to join first women's professional baseball league",
          meta: "Nine.com.au · August 2026",
          copy: "Claire is among the Australians featured on joining the new professional league in the United States.",
          href: "/career#media",
          image: { src: "/images/next-up-media.jpg", alt: "Featured media" },
        },
        {
          kind: "Partnerships",
          title: "[Sponsor announcement]",
          meta: "Partnership",
          copy: "Placeholder for a sponsorship or brand partnership announcement.",
          href: "/sponsorship",
          image: { src: "/images/next-up-partnership.jpg", alt: "Partnership announcement" },
        },
      ],
    },
    social: {
      eyebrow: "Instagram",
      heading: "Follow the journey.",
      copy: "From the field to the moments in between. Follow along for baseball, training, competition and everything that comes with the game.",
      cta: "Follow on Instagram",
      posts: [
        "https://www.instagram.com/p/Df3flafCGXv/",
        "https://www.instagram.com/p/Dda7LKCEx9M/",
        "https://www.instagram.com/reel/DfjcFRpu167/",
        "https://www.instagram.com/reel/DgeQfqduAAV/",
        "https://www.instagram.com/reel/DgUbEbXTX1e/",
        "https://www.instagram.com/p/DgDvSYYk8x-/",
      ],
    },
  },

  career: {
    header: {
      eyebrow: "Career",
      title: "Built for the",
      titleAccent: "big moments.",
      intro: "From the United States to Japan, the professional journey so far.",
      image: { src: "/images/career-lead.jpg", alt: "Claire O'Sullivan pitching in competition" },
    },
    experience: {
      eyebrow: "On the field",
      heading: "Professional experience",
      copy: "Experience competing in professional baseball environments in the United States and Japan. Different leagues, different cultures, the same standard every time she takes the mound.",
      regions: [
        { name: "USA", detail: "New York Heights · WPBL" },
        { name: "Japan", detail: "Zenko Beams · Kyushu Honeys" },
      ],
      statsLabel: "Career numbers",
      stats: [
        { value: "3", label: "Countries played" },
        { value: "3×", label: "Women's World Cups" },
        { value: "4×", label: "National titles" },
      ],
    },
    timeline: {
      eyebrow: "Timeline",
      heading: "The journey",
      items: [
        {
          start: "2026",
          end: "Present",
          place: "United States",
          title: "New York Heights",
          copy: "Women's Professional Baseball League (WPBL). One of the first Australians signed to play in the league.",
        },
        { start: "2025", end: "Present", place: "Japan", title: "Zenko Beams", copy: "Japanese national championship winner." },
        { start: "2023", end: "2024", place: "Japan", title: "Kyushu Honeys", copy: "" },
        { start: "2020", end: "Present", place: "Australia", title: "Eastern Suburbs Dolphins", copy: "Eight-time club MVP." },
        { start: "2012", end: "2024", place: "Australia", title: "Woy Woy Wolves Baseball Club", copy: "" },
        { start: "2011", end: "2020", place: "Australia", title: "Greenway Giants Baseball Club", copy: "" },
      ],
    },
    highlights: {
      eyebrow: "Highlights",
      heading: "Career highlights",
      items: [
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
        { stat: "4×", title: "NSW Women's Baseball League awards", detail: "MVP, hitting award and shortstop of the year" },
        { stat: "8×", title: "Eastern Suburbs Dolphins MVP", detail: "Club most valuable player" },
      ],
    },
    media: {
      eyebrow: "In the media",
      heading: "Press & podcasts",
      linkLabel: "Open",
      items: [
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
      ],
    },
  },

  coaching: {
    header: {
      eyebrow: "Coaching",
      title: "Baseball",
      titleAccent: "coaching.",
      intro: "1:1, group and team sessions in pitching, hitting and fielding, coached by a professional player.",
      image: { src: "/images/coaching-lead.jpg", alt: "Claire O'Sullivan during a coaching session" },
    },
    formats: {
      eyebrow: "Sessions",
      heading: "1:1, groups and teams",
      items: [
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
      cta: "Coaching enquiries",
    },
    teaser: {
      eyebrow: "Coaching",
      heading: "Specialised. Personal. Results-driven.",
      copy: "1:1, group and team coaching built around the players in front of her. Lessons drawn from professional dugouts in America and Japan, broken down so they actually stick.",
      image: {
        src: "/images/coaching.jpg",
        alt: "Claire O'Sullivan driving through a swing at the plate",
        objectPosition: "55% 40%",
      },
      disciplines: [
        { name: "Pitching", copy: "Develop mechanics, build velocity and improve control." },
        { name: "Hitting", copy: "Improve technique, create better contact and build consistency." },
        { name: "Fielding", copy: "Sharpen footwork, reaction time and game awareness." },
      ],
      pillars: ["Technique and performance", "Mental approach", "Game awareness", "Personal development"],
      cta: "Book a session",
    },
  },

  sponsorship: {
    header: {
      eyebrow: "Sponsorship",
      title: "Back the",
      titleAccent: "journey.",
      intro: "Partner with one of the first Australians in the Women's Professional Baseball League.",
      image: { src: "/images/sponsorship-lead.jpg", alt: "Claire O'Sullivan in competition" },
    },
    why: {
      eyebrow: "Why partner",
      heading: "Back the journey.",
      copy: "Claire is one of the first Australians signed to the Women's Professional Baseball League, with a career spanning Australia, Japan and the United States. Partners help her compete at the highest level and grow the women's game along the way.",
      proof: [
        { stat: "WPBL", label: "One of the first Australians signed" },
        { stat: "3×", label: "Women's World Cup, Australian team" },
        { stat: "3", label: "Countries played: Australia, Japan, USA" },
      ],
    },
    ways: {
      eyebrow: "Ways to partner",
      heading: "Partnership options",
      items: [
        { title: "Sponsorship", copy: "Support Claire's season, travel and competition across three countries." },
        { title: "Equipment & apparel", copy: "Gear, footwear and training equipment used on the field and in coaching sessions." },
        { title: "Brand partnerships", copy: "Content, appearances and collaborations with brands that share her drive." },
      ],
    },
    supporters: {
      eyebrow: "Supporters",
      heading: "Current sponsors",
      copy: "Thank you to the partners backing Claire's career.",
      items: [{ name: "4D", href: "" }],
    },
    enquiry: {
      eyebrow: "Enquire",
      heading: "Become a sponsor",
      copy: "Interested in partnering with Claire? Send a short note about your brand and what you have in mind, and she'll come back to you.",
      cta: "Enquire about sponsorship",
      subject: "Sponsorship enquiry",
    },
  },

  contact: {
    header: {
      eyebrow: "Contact",
      title: "Get in",
      titleAccent: "touch.",
      intro: "Coaching, partnerships or media. Pick the right lane and Claire will come back to you.",
      image: { src: "/images/contact-lead.jpg", alt: "Claire O'Sullivan" },
    },
    enquiries: {
      coaching: {
        title: "Coaching enquiries",
        copy: "1:1, group and team sessions in pitching, hitting and fielding. Tell Claire about the player or team, their level and what they want to work on.",
      },
      sponsorship: {
        title: "Sponsorship & partnerships",
        copy: "Brand partnerships, equipment and sponsorship opportunities.",
      },
      media: { title: "Media", copy: "Interviews, features, appearances and speaking." },
    },
    emailLabel: "Enquiries",
  },

  about: {
    visible: false,
    header: {
      eyebrow: "About",
      title: "Different game.",
      titleAccent: "Same drive.",
      intro: "Professional baseball player. Competitor. Coach. Always working towards the next level.",
      image: { src: "/images/about-lead.jpg", alt: "Claire O'Sullivan" },
    },
    portrait: { src: "/images/about-portrait.jpg", alt: "Portrait of Claire O'Sullivan" },
    story: {
      eyebrow: "The story",
      heading: "Where it started",
      paragraphs: [
        "[Placeholder biography: where Claire grew up, how she found baseball and the path that led her to the professional game.]",
        "[Placeholder: her experience playing professionally in the United States and Japan, and what each taught her.]",
        "[Placeholder: what drives her now, on the field and as a coach.]",
      ],
      cta: "See the career",
    },
    values: {
      eyebrow: "What matters",
      heading: "On and off the field",
      items: [
        { title: "Compete", copy: "[Placeholder: what competing means to Claire.]" },
        { title: "Prepare", copy: "[Placeholder: how she trains and gets ready.]" },
        { title: "Pass it on", copy: "[Placeholder: why coaching matters to her.]" },
      ],
    },
  },
};
