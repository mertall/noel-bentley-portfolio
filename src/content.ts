/**
 * Portfolio facts for Noël Bentley.
 * Roles, dates, metrics, and tools come from her résumé.
 * Show links, episode URLs, and bylines come from the verified public pages.
 *
 * Our Underground Library itself is licensed. Do not add the film, a link to it, or stills from it.
 * The only exception on this page is the public “Taxes” marketing teaser Noël provided.
 * To publish any other sample, set `href` on that slot.
 */

export const profile = {
  name: "Noël Bentley",
  positioning: "Program Leader, Community Producer & Content Strategist",
  location: "Chicago, IL",
  email: "n2b@ebadv.com",
  linkedIn: "https://www.linkedin.com/in/no%C3%ABlbentley",
  linkedInLabel: "linkedin.com/in/noëlbentley",
  education: {
    degree: "Bachelor of Arts in Journalism",
    school: "DePaul University",
    place: "Chicago, IL",
    date: "June 2025",
  },
} as const;

export type SampleSlot = {
  id: string;
  ask: string;
  detail: string;
  href?: string;
};

export const highlights = [
  {
    value: "3,000",
    label: "First-year students scaled",
    source: "Future Forward, DePaul",
  },
  {
    value: "9",
    label: "Curriculum modules",
    source: "Mapped to learning outcomes",
  },
  {
    value: "200%",
    label: "Digital engagement growth",
    source: "Reparations Media",
  },
  {
    value: "10+",
    label: "Chicago-area CBO partners",
    source: "Evanston to Calumet Park",
  },
  {
    value: "400",
    label: "Event attendees, up to",
    source: "DePaul cross-department events",
  },
] as const;

export const cafe = {
  org: "n2b productions",
  title: "Café con Soul",
  meta: "Music podcast · July 2026 – Present",
  summary:
    "A Chicago cozy morning music podcast, filmed live with local artists. Noël Bentley and Sara Cabral co-created and co-host it, and n2b productions produces the show. Noël schedules monthly shoot days with artists, staff, and camera crew, directs the edits, clips social content, and lines up weekly releases. The show partners with local coffee shops — product mentions on social and in episode, in exchange for order discounts — and she produces artists’ official music videos from concept through post-production.",
  youtube: "https://www.youtube.com/@Caf%C3%A9conSoul",
  instagram: "https://www.instagram.com/cafeconsoulhq/",
  instagramHandle: "@cafeconsoulhq",
  episodes: [
    {
      id: "ep0",
      label: "Episode 0",
      title: "Por la Anécdota",
      href: "https://www.youtube.com/watch?v=dcn8jI-aGeE",
      image: "episodes/ep0.jpg",
    },
    {
      id: "ep1",
      label: "Episode 1",
      title: "Seb the Optimist",
      live: "Live in the A.M.",
      href: "https://www.youtube.com/watch?v=PuphqbNL7SA",
      image: "episodes/ep1.jpg",
    },
    {
      id: "ep2",
      label: "Episode 2",
      title: "1-900-MIMIDREAM",
      live: "Live in the A.M.",
      href: "https://www.youtube.com/watch?v=GELpI3WCbaw",
      image: "episodes/ep2.jpg",
    },
    {
      id: "ep3",
      label: "Episode 3",
      title: "Tyrese Witherspoon & Rachel2k",
      live: "Live in the A.M.",
      href: "https://www.youtube.com/watch?v=WAyuGLdMmxs",
      image: "episodes/ep3.jpg",
    },
  ],
  samples: [
    {
      id: "cafe-bts",
      ask: "Instagram or behind-the-scenes stills",
      detail:
        "Send a few photos, or a link to an Instagram highlight. The pictures above are the public YouTube title cards.",
    },
  ] satisfies SampleSlot[],
};

export const newMoon = {
  title: "“New Moon” — 1-800-MIMIXDREAM",
  meta: "Music video, produced by n2b productions",
  stills: [
    { src: "assets/new-moon-1.jpg", alt: "Still 1 from the New Moon music video" },
    { src: "assets/new-moon-2.jpg", alt: "Still 2 from the New Moon music video" },
    { src: "assets/new-moon-3.jpg", alt: "Still 3 from the New Moon music video" },
    { src: "assets/new-moon-4.jpg", alt: "Still 4 from the New Moon music video" },
  ],
} as const;

export const futureForward = {
  org: "DePaul University Career Center",
  title: "Future Forward",
  meta: "First-year program · February 2023 – Present",
  summary:
    "Leads the rebuild of the Career Center’s first-year program, scaling Future Forward to all 3,000 incoming freshmen as part of a four-phase departmental redesign. She develops the curriculum and documentation, mapping all 9 modules and quarterly assignments to department learning outcomes, with e-learning practice in Rise360 and Coursera. The work also includes cross-department events for up to 400 attendees and supervision of 5 student employees.",
  samples: [
    {
      id: "ff-rise360",
      ask: "Rise360 or Coursera module",
      detail: "A shareable link or embed for one Future Forward module — Rise360 or Coursera.",
    },
    {
      id: "ff-curriculum",
      ask: "Curriculum or writing sample",
      detail: "A module outline, assignment, or learning-outcome map you are comfortable publishing.",
    },
  ] satisfies SampleSlot[],
  eventClips: {
    label: "Student event clips",
    clips: [
      {
        src: "assets/depaul-event-1.mp4",
        poster: "assets/depaul-event-1-poster.jpg",
        caption: "DePaul student event, clip 1",
        label: "DePaul student event clip 1",
      },
      {
        src: "assets/depaul-event-2.mp4",
        poster: "assets/depaul-event-2-poster.jpg",
        caption: "DePaul student event, clip 2",
        label: "DePaul student event clip 2",
      },
    ],
  },
};

/**
 * Organization links, plus the public “Taxes” marketing teaser.
 * The licensed Our Underground Library film itself stays text — no link, embed, or still of that work.
 */
export const reparations = {
  org: "Reparations Media NFP",
  title: "Community programs",
  meta: "Community engagement & production · July 2025 – Present",
  summary:
    "As Community Engagement Specialist & Producer, she coordinates events with 10+ community-based organizations, reaching residents from Evanston to Calumet Park, and leads hands-on journalism workshops for 20+ teens at 4 South Side youth organizations. Digital engagement grew 200% after she built social distribution strategies and a content tracking system for film screenings, educational animations, and podcasts.",
  licensedWork: {
    name: "Our Underground Library",
    note: "Licensed educational animation and music video. The licensed work itself is not shown here.",
  },
  teaser: {
    kicker: "Public marketing teaser",
    title: "“Taxes”",
    video: "assets/taxes-teaser.mp4",
    poster: "assets/taxes-poster.jpg",
    note: "A public marketing teaser for Our Underground Library. The licensed film itself is not embedded here.",
  },
  links: [
    { label: "reparationsmedia.org", href: "https://www.reparationsmedia.org/" },
    { label: "YouTube channel", href: "https://www.youtube.com/@reparationsmedia" },
  ],
  screeningPhotos: {
    caption: "Reparations Media community screening, October 2026.",
    photos: [
      {
        src: "assets/reparations-screening-1.jpg",
        alt: "Panelists seated on stage during a post-screening discussion, with a survey QR code on the screen behind them",
      },
      {
        src: "assets/reparations-screening-2.jpg",
        alt: "A speaker standing on stage beside seated panelists, seen from the audience",
      },
      {
        src: "assets/reparations-screening-3.jpg",
        alt: "An audience member photographing the panel on stage",
      },
    ],
  },
};

export const demoDuck = {
  org: "Demo Duck",
  title: "Content marketing",
  meta: "Content Marketing Intern · January 2024 – April 2024",
  summary:
    "Built and maintained a content calendar with the creative team across social, blog, and newsletters, increasing organic search appearances by 12%. Supported the Managing Director on SEO strategy, optimizing website content with high-ranking keywords, and managed the social video cycle from shooting and editing through publishing.",
  samples: [
    {
      id: "dd-writing",
      ask: "Writing sample",
      detail: "A blog post, newsletter, or page you wrote or optimized. A public URL or a PDF both work.",
    },
    {
      id: "dd-video",
      ask: "Social video",
      detail: "A link or embed for a social video you shot, edited, or published during the internship.",
    },
  ] satisfies SampleSlot[],
};

export const writing = [
  {
    id: "conviction",
    outlet: "Fourteen East",
    date: "December 2023",
    title: "Conviction is only the first barrier — the unfortunate truths of life after prison",
    credit: "Bylined article",
    href: "https://fourteeneastmag.com/index.php/2023/12/22/conviction-is-only-the-first-barrier-the-unfortunate-truths-of-life-after-prison/",
    action: "Read on Fourteen East",
  },
  {
    id: "aangs",
    outlet: "Fourteen East",
    date: "May 2024",
    title: "Two Aangs; two completely different characters",
    credit: "Bylined article",
    href: "https://fourteeneastmag.com/index.php/2024/05/03/two-aangs-two-completely-different-characters/",
    action: "Read on Fourteen East",
  },
  {
    id: "in-the-loop",
    outlet: "In the Loop",
    date: "Fourteen East Substack",
    title: "Northwestern encampment, FEST headliner, and diversity in the newsroom",
    credit:
      "Noël is a named writer on the In the Loop team and the columnist for “Hey, Check This Out!” in this issue.",
    href: "https://intheloopnews.substack.com/p/northwestern-encampment-fest-headliner",
    action: "Read the issue",
  },
] as const;

export type Role = {
  id: string;
  title: string;
  org: string;
  dates: string;
  current: boolean;
  note?: string;
  points: string[];
};

export const roles: Role[] = [
  {
    id: "depaul",
    title: "Assistant Director, Early Engagement",
    org: "DePaul University, Career Center",
    dates: "February 2023 – Present",
    current: true,
    note: "Promoted twice, from Early Engagement Coordinator and Promotion and Outreach Assistant.",
    points: [
      "Leads the rebuild of the first-year program, Future Forward, scaling it to all 3,000 incoming freshmen as part of a four-phase departmental redesign.",
      "Develops program curriculum and documentation, mapping all 9 modules and quarterly assignments to department learning outcomes so content and assessment stay consistent at scale.",
      "Supervises, trains, and mentors 5 student employees — expectations, schedules, drop-in services, weekly 1:1s, quarterly reviews, and trainings.",
      "Plans and runs cross-department events for up to 400 attendees to build belonging among Future Forward students.",
      "Tracks quarterly progress, workshop, and event attendance to refine the program each term.",
    ],
  },
  {
    id: "reparations",
    title: "Community Engagement Specialist & Producer",
    org: "Reparations Media NFP",
    dates: "July 2025 – Present",
    current: true,
    points: [
      "Coordinates community events with 10+ community-based organizations, reaching residents from Evanston to Calumet Park.",
      "Designs curriculum and leads hands-on journalism workshops for 20+ teens at 4 South Side youth organizations, guiding storytelling from brainstorm through final product.",
      "Achieved 200% growth in digital engagement by developing social media distribution strategies through a content tracking system for film screenings, educational animations, and podcasts.",
      "Leads Our Underground Library, a licensed educational animation and music video. The licensed work itself is not shown here.",
    ],
  },
  {
    id: "n2b",
    title: "Founder & Head Producer",
    org: "n2b productions",
    dates: "July 2026 – Present",
    current: true,
    points: [
      "Co-founded, co-produces, and co-hosts Café con Soul with Sara Cabral, a musical performance podcast featuring local Chicago talent.",
      "Schedules monthly shoot days, coordinating artists, staff, and camera crew; reviews footage, directs edits, clips content for social media, and schedules weekly releases leading up to each episode.",
      "Partners with local coffee shops, marketing their products on socials and in-episode in exchange for order discounts.",
      "Produces artists’ official music videos end to end, from creative brainstorming and concept development through day-of filming and post-production coordination with editors.",
    ],
  },
  {
    id: "demoduck",
    title: "Content Marketing Intern",
    org: "Demo Duck",
    dates: "January 2024 – April 2024",
    current: false,
    points: [
      "Increased organic search appearances by 12% by building and maintaining a content calendar with the creative team across social, blog, and newsletters.",
      "Supported the Managing Director in developing SEO strategy, optimizing website content with high-ranking keywords to improve Google search visibility.",
      "Managed the full social media production cycle, shooting, editing, and publishing content across platforms.",
    ],
  },
];

export const practices = [
  {
    title: "Program & Curriculum Design",
    points: [
      "First-year career programs rebuilt and scaled to an entire incoming class",
      "Nine-module curricula and quarterly assignments mapped to learning outcomes",
      "Workshop curricula for youth journalism, from brainstorm to finished story",
      "Assessment kept consistent through shared documentation",
      "Quarterly tracking of progress, workshops, and event attendance",
    ],
  },
  {
    title: "Video & Podcast Production",
    points: [
      "Podcast co-producing and co-hosting, including shoot days and release schedules",
      "Music videos from concept and filming through post-production",
      "Edit direction, social clips, and a weekly publishing cadence",
      "Social video shooting, editing, and publishing",
    ],
  },
  {
    title: "Community & Partnerships",
    points: [
      "Partnerships with 10+ community-based organizations",
      "South Side youth organizations and teen journalism workshops",
      "Cross-department events for up to 400 attendees",
      "Local coffee shop collaborations tied to a recurring show",
      "Hiring, training, and mentoring a student staff of 5",
    ],
  },
] as const;

export const toolGroups = [
  {
    label: "Program & e-learning",
    items: ["Rise360", "Coursera", "Suitable"],
  },
  {
    label: "Video & audio",
    items: ["Adobe Premiere Pro", "Adobe Audition", "Switcher Studio"],
  },
  {
    label: "Email & campaigns",
    items: ["MailChimp", "Campaign Monitor"],
  },
  {
    label: "Social distribution",
    items: ["Instagram", "LinkedIn", "Facebook", "TikTok"],
  },
  {
    label: "Collaboration",
    items: [
      "Google Workspace (Docs, Slides, Sheets)",
      "Microsoft Office (OneDrive, Outlook, Word, Excel)",
      "Zoom",
      "Google Meet",
    ],
  },
] as const;
