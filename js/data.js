// every project lives here. cards on home / dev / design and each case page
// (work.html?p=<slug>) are all rendered from this list.
//
// fields:
//   slug, kind ("dev" | "design"), title, line (one sentence), role, year, tags
//   cover: { src, alt, fit? }      thumbnail for cards
//   theme: accent colour + layout variant for the case page
//   brief / did[] / result         the short case study
//   stats: [[number, label], ...]  optional big numbers
//   gallery: [{ src, alt, cap }]   images shown on the case page
//   widget: name of the interactive piece on the case page (see case.js)
//   links: [{ label, href }]

const img = (path) => `assets/img/${path}`;

export const WORKS = [
  {
    slug: "menkai",
    kind: "dev",
    title: "menkai website",
    line: "the first website for a novosibirsk dealer of mining dump trucks, semi-trailers and shipping containers.",
    role: "freelance web developer",
    year: "2024",
    client: "ООО «Мэнкай», novosibirsk",
    tags: ["html", "css", "vanilla js", "client work"],
    cover: { src: img("menkai/home.jpg"), alt: "Menkai website home page with a sunrise road photo and product thumbnails" },
    theme: { accent: "#e5342b", variant: "browser" },
    brief:
      "a novosibirsk dealer of mining dump trucks, semi-trailers and shipping containers had no website. buyers needed somewhere to browse the models, compare specs, and find the sales contacts.",
    did: [
      "hand-coded a multi-page product site in html, css and vanilla javascript: catalog navigation, a spec page for each model, about and contacts pages.",
      "built the interactive parts from scratch: an auto-advancing image carousel, a responsive hamburger menu, and product galleries generated from a javascript data map.",
      "added an animated intro that transitions into the home page.",
    ],
    result:
      "the company used the site from june 2024 to 2026. i'm now redesigning it in figma and rebuilding it with what i've learned since.",
    stats: [["2024–26", "in use by the company"], ["3 mos", "to build, apr – jun 2024"], ["0", "frameworks"]],
    gallery: [
      { src: img("menkai/home.jpg"), alt: "Menkai home page on desktop", cap: "home page", device: "desktop" },
      { src: img("menkai/product.jpg"), alt: "Shacman Tongli 110A dump truck spec page", cap: "model spec page", device: "desktop" },
    ],
    widget: "device",
  },

  {
    slug: "aplus",
    kind: "design",
    title: "a+ gutter & window cleaning",
    line: "seasonal carousels, a door hanger and reels for a local service business in kamloops, bc.",
    role: "marketing graphic designer (remote)",
    year: "2026",
    tags: ["canva", "capcut", "mailchimp", "meta business suite", "print"],
    cover: { src: img("aplus/freeze-1.jpg"), alt: "Beat the freeze carousel cover with icicles hanging from a gutter" },
    theme: { accent: "#f2c94c", variant: "feed" },
    brief:
      "a local gutter and window cleaning business in kamloops needed homeowners to book at the right moment of each season. i'm the solo designer and content producer, from first idea to published post.",
    did: [
      "built each carousel around one message you can read at a glance: book your gutters before the freeze, and permanent lighting installs for the holidays.",
      "designed mailchimp email newsletters, posters and a two-sided door hanger.",
      "produce short-form reels from concept through edit and upload in capcut.",
      "write platform-specific copy for instagram and facebook in meta business suite, and use post analytics to decide what to boost and re-share.",
      "keep a bi-weekly publishing cadence, at least one new piece every two weeks, through a shared task tracker with deadlines.",
    ],
    result: "the top reel reached 4,000+ views, and one poster reached 1,000 views in 3 hours with no paid boost.",
    stats: [["4,000+", "views on the top reel"], ["1,000", "views in 3 hours, no paid boost"], ["1+", "new piece every two weeks"]],
    collections: [
      {
        name: "beat the freeze",
        slides: [
          { src: img("aplus/freeze-1.jpg"), alt: "Beat the freeze. Get your gutters cleaned before it freezes.", cap: "1 / the hook" },
          { src: img("aplus/freeze-2.jpg"), alt: "What freezing does to a fall gutter: ice dams, sagging gutters, icy walkways", cap: "2 / the problem" },
          { src: img("aplus/freeze-3.jpg"), alt: "One visit. Winter-ready. Checklist of what the cleaning covers", cap: "3 / the fix" },
          { src: img("aplus/freeze-4.jpg"), alt: "Book before we hit 0°C, with a thermometer graphic", cap: "4 / the deadline" },
          { src: img("aplus/freeze-5.jpg"), alt: "Book before it freezes. Call to book", cap: "5 / the ask" },
        ],
      },
      {
        name: "permanent lighting",
        slides: [
          { src: img("aplus/lighting-1.jpg"), alt: "Permanent outdoor lighting is here", cap: "1 / the hook" },
          { src: img("aplus/lighting-2.jpg"), alt: "Our install, every colour, year-round", cap: "2 / the promise" },
          { src: img("aplus/lighting-3.jpg"), alt: "House lit with permanent lights, before and after", cap: "3 / the proof" },
          { src: img("aplus/lighting-4.jpg"), alt: "Installed by us, trusted by you", cap: "4 / the trust" },
          { src: img("aplus/lighting-5.jpg"), alt: "Scan to get your quote", cap: "5 / the ask" },
        ],
      },
    ],
    extras: [
      { src: img("aplus/door-hanger-front.jpg"), alt: "Door hanger front for light installation", cap: "door hanger · front" },
      { src: img("aplus/door-hanger-back.jpg"), alt: "Door hanger back with contact details", cap: "door hanger · back" },
    ],
    reels: [
      { src: "assets/video/aplus/reel-1.mp4", cap: "emotional storytelling · seasonal" },
      { src: "assets/video/aplus/reel-2.mp4", cap: "service showcase · promo" },
      { src: "assets/video/aplus/reel-3.mp4", cap: "service showcase · intro" },
      { src: "assets/video/aplus/reel-4.mp4", cap: "punchier · trend-based" },
    ],
    widget: "carousel",
  },

  {
    slug: "umass-design",
    kind: "design",
    title: "umass design, every format",
    line: "one event graphic, rebuilt for instagram, discord, linkedin and two campus screens.",
    role: "social media coordinator",
    year: "2026",
    tags: ["figma", "canva", "mailchimp", "multi-format"],
    cover: { src: img("umass/blind-logo-instagram.jpg"), alt: "Blind Logo event Instagram post" },
    theme: { accent: "#9b7fd4", variant: "formats" },
    brief:
      "umass design promotes every event on four channels, and each one wants a different shape: a 4:5 instagram post, a 5:2 discord banner, a 16:9 linkedin event, and portrait and landscape screens around campus.",
    did: [
      "design each event once in figma or canva, then rebuild it for every format instead of cropping, so the title and date stay readable at every size.",
      "run the club's instagram end to end: feed posts, day-of stories, recap carousels and reposts from partner clubs.",
      "post event announcements in other relevant discord servers to reach students outside the club.",
      "send a weekly mailchimp newsletter for events and free software for designers.",
    ],
    result: "three events promoted so far this semester, each across four channels.",
    stats: [["5", "formats per event"], ["4", "channels"], ["3", "events this semester"]],
    sets: [
      {
        name: "blind logo",
        items: [
          { src: img("umass/blind-logo-instagram.jpg"), alt: "Blind Logo Instagram post", cap: "instagram", ratio: "4 / 5" },
          { src: img("umass/blind-logo-discord.jpg"), alt: "Blind Logo Discord event banner", cap: "discord", ratio: "5 / 2" },
          { src: img("umass/blind-logo-linkedin.jpg"), alt: "Blind Logo LinkedIn event cover", cap: "linkedin", ratio: "16 / 9" },
          { src: img("umass/blind-logo-south-college.jpg"), alt: "Blind Logo South College screen", cap: "south college screen", ratio: "16 / 9" },
          { src: img("umass/blind-logo-cics.jpg"), alt: "Blind Logo CICS screen", cap: "cics screen", ratio: "9 / 16" },
        ],
      },
      {
        name: "horror show",
        items: [
          { src: img("umass/horror-show-instagram.jpg"), alt: "Horror Show Instagram post", cap: "instagram", ratio: "4 / 5" },
          { src: img("umass/horror-show-discord.jpg"), alt: "Horror Show Discord event banner", cap: "discord", ratio: "5 / 2" },
          { src: img("umass/horror-show-linkedin.jpg"), alt: "Horror Show LinkedIn event cover", cap: "linkedin", ratio: "16 / 9" },
          { src: img("umass/horror-show-south-college.jpg"), alt: "Horror Show South College screen", cap: "south college screen", ratio: "16 / 9" },
          { src: img("umass/horror-show-cics.jpg"), alt: "Horror Show CICS screen", cap: "cics screen", ratio: "9 / 16" },
        ],
      },
    ],
    widget: "formats",
  },

  {
    slug: "yearbook",
    kind: "design",
    title: "the 2024–25 yearbook",
    line: "139 pages for the american school of ulaanbaatar, made as editor-in-chief.",
    role: "yearbook editor-in-chief",
    year: "2024–25",
    tags: ["canva", "editorial design", "team lead"],
    cover: { src: img("yearbook/cover.jpg"), alt: "ASU's 2024-2025 yearbook cover, a sticker collage" },
    theme: { accent: "#f2a93b", variant: "book" },
    brief:
      "a school yearbook has to cover a whole year, every class, club and event, and still feel like one book. ours was made by students, during the school year, alongside everything else.",
    did: [
      "led the yearbook as editor-in-chief two years running, as part of the digital media program i co-founded.",
      "built the book in canva: a sticker-collage cover, full-bleed section openers, and collage spreads for events like homecoming and pep rally.",
      "in year two, co-taught 24 students and organized them into four production teams: editing, news video, podcast and yearbook.",
    ],
    result: "a 139-page book covering the 2024–25 school year, the second edition i led.",
    stats: [["139", "pages"], ["2", "editions as editor-in-chief"], ["24", "students on the media team"]],
    spreads: [
      [{ src: img("yearbook/cover.jpg"), alt: "Yearbook cover", cap: "cover" }],
      [
        { src: img("yearbook/middle-school-1.jpg"), alt: "Middle school section opener, left page", cap: "p. 13" },
        { src: img("yearbook/middle-school-2.jpg"), alt: "Middle school section opener, right page", cap: "p. 14" },
      ],
      [
        { src: img("yearbook/high-school-1.jpg"), alt: "High school section opener, left page", cap: "p. 33" },
        { src: img("yearbook/high-school-2.jpg"), alt: "High school section opener, right page", cap: "p. 34" },
      ],
      [
        { src: img("yearbook/homecoming-1.jpg"), alt: "Homecoming dance collage spread", cap: "p. 105" },
        { src: img("yearbook/homecoming-2.jpg"), alt: "Pep rally collage spread", cap: "p. 106" },
      ],
      [
        { src: img("yearbook/organizations-1.jpg"), alt: "Student organizations section opener, left page", cap: "p. 109" },
        { src: img("yearbook/organizations-2.jpg"), alt: "Student organizations section opener, right page", cap: "p. 110" },
      ],
    ],
    widget: "book",
  },

  {
    slug: "player-select",
    kind: "design",
    title: "player select",
    line: "an industry panel announced like a retro character-select screen.",
    role: "designer, umass design",
    year: "2026",
    tags: ["event campaign", "templating", "pixel art"],
    cover: { src: img("player-select/lineup.jpg"), alt: "Meet the panelists, player select lineup" },
    theme: { accent: "#48c2be", variant: "arcade" },
    brief:
      "umass design hosted an industry panel with three product designers from ark labs, liberty mutual and pixeledge. panel announcements usually look the same: a row of headshots and job titles.",
    did: [
      "borrowed the most familiar \"meet the cast\" screen there is, the video game character select, and made each panelist a playable character with a pixel avatar.",
      "built one character-file layout and reused it for every panelist, so the posts read as a series and each new one took minutes.",
    ],
    result: "one poster, one lineup and three character files, all from a single template.",
    stats: [["1", "template"], ["3", "character files"], ["5", "posts"]],
    gallery: [
      { src: img("player-select/panel.jpg"), alt: "Industry panel poster", cap: "the poster" },
      { src: img("player-select/lineup.jpg"), alt: "Meet the panelists lineup", cap: "the lineup" },
      { src: img("player-select/sahil.jpg"), alt: "Sahil Chaturvedi character file", cap: "1P · sahil" },
      { src: img("player-select/rowena.jpg"), alt: "Rowena Leung character file", cap: "2P · rowena" },
      { src: img("player-select/christiana.jpg"), alt: "Christiana Lee character file", cap: "3P · christiana" },
    ],
    widget: "select",
  },

  {
    slug: "zero-dollars",
    kind: "design",
    title: "$0.00",
    line: "six free tools for students, formatted as itemized receipts.",
    role: "designer, umass design",
    year: "2026",
    tags: ["info design", "reusable template", "copywriting"],
    cover: { src: img("zero-dollars/cover.jpg"), alt: "$0.00 design tools every UMass student can claim" },
    theme: { accent: "#f4efe3", variant: "receipt" },
    brief:
      "a \"free tools for students\" post is usually a grid of logos nobody stops for. the point was that every one of these is free for umass students.",
    did: [
      "turned each tool into an itemized receipt with a total of $0.00, so the punchline is in the format.",
      "one receipt layout, six sets of data: umass it, figma, framer, notion, fontshare and github.",
    ],
    result: "a seven-slide carousel built from one reusable template.",
    gallery: [
      { src: img("zero-dollars/cover.jpg"), alt: "$0.00 cover", cap: "cover" },
      { src: img("zero-dollars/umass-it.jpg"), alt: "UMass IT receipt", cap: "umass it" },
      { src: img("zero-dollars/figma.jpg"), alt: "Figma receipt", cap: "figma" },
      { src: img("zero-dollars/framer.jpg"), alt: "Framer receipt", cap: "framer" },
      { src: img("zero-dollars/notion.jpg"), alt: "Notion receipt", cap: "notion" },
      { src: img("zero-dollars/fontshare.jpg"), alt: "Fontshare receipt", cap: "fontshare" },
      { src: img("zero-dollars/github.jpg"), alt: "GitHub receipt", cap: "github" },
    ],
    widget: "receipt",
  },

  {
    slug: "thanksgiving",
    kind: "design",
    title: "thanksgiving, in pie charts",
    line: "a holiday carousel for umass design, told one pie chart at a time.",
    role: "designer, umass design",
    year: "2026",
    tags: ["carousel", "illustration", "data viz"],
    cover: { src: img("thanksgiving/cover.jpg"), alt: "A designer's Thanksgiving in pie charts" },
    theme: { accent: "#c98bdc", variant: "deck" },
    brief: "a light, seasonal post for the club's feed that still feels like it came from designers.",
    did: [
      "wrote it as five slides, each one a pie chart about thanksgiving: what we're thankful for, dinner conversation, the leftovers, and the semester so far.",
      "kept one chart style across every slide so the joke lands as a set.",
    ],
    result: "a five-slide carousel for thanksgiving.",
    gallery: [
      { src: img("thanksgiving/cover.jpg"), alt: "A designer's Thanksgiving in pie charts", cap: "cover" },
      { src: img("thanksgiving/thankful.jpg"), alt: "What I'm thankful for pie chart", cap: "thankful for" },
      { src: img("thanksgiving/dinner.jpg"), alt: "Thanksgiving dinner conversation pie chart", cap: "dinner talk" },
      { src: img("thanksgiving/leftovers.jpg"), alt: "The leftovers pie chart", cap: "leftovers" },
      { src: img("thanksgiving/semester.jpg"), alt: "What we're thankful for this semester pie chart", cap: "this semester" },
    ],
    widget: "deck",
  },

  {
    slug: "portfolio",
    kind: "dev",
    title: "this portfolio",
    line: "designed in figma, then hand-coded in html, css and vanilla javascript. no frameworks, no build step.",
    role: "designer & developer",
    year: "2026",
    tags: ["figma", "html", "css", "vanilla js"],
    cover: { src: img("portfolio/home.jpg"), alt: "This portfolio's home page" },
    theme: { accent: "#ea9cc4", variant: "blueprint" },
    brief:
      "i wanted one place for both halves of what i do, and i wanted the site itself to be proof of the code half.",
    did: [
      "designed the pages in figma first, then rebuilt them in plain html, css and javascript modules.",
      "the grid and the snapping coordinate cursor are drawn on a canvas; the nav, cards and case pages are rendered from one data file.",
      "kept it dependency-free so it runs straight from github pages.",
    ],
    result: "the site you're looking at. the commit history shows how it was built, one section at a time.",
    gallery: [{ src: img("portfolio/home.jpg"), alt: "Portfolio home page", cap: "home" }],
    links: [{ label: "source on github", href: "https://github.com/mrlmegan/my-portfolio" }],
    widget: "blueprint",
  },
];

// smaller pieces, shown as a poster strip.
// items that share a `series` are drawn as one linked set.
export const SERIES = {
  "lost-in-translation": { name: "lost in translation", note: "one event, three posts" },
};

export const SIDE_QUESTS = [
  { src: img("posters/lost-in-translation.jpg"), alt: "Lost in Translation event poster", cap: "lost-in-translation.png", series: "lost-in-translation" },
  { src: img("posters/design-to-code.jpg"), alt: "Design-to-code challenge poster", cap: "design-to-code.png", series: "lost-in-translation" },
  { src: img("posters/designers-meet-developers.jpg"), alt: "Designers, meet developers poster", cap: "designers-meet-devs.png", series: "lost-in-translation" },
  { src: img("posters/linkedin-clinic.jpg"), alt: "Portfolio and LinkedIn clinic poster", cap: "portfolio-clinic.png" },
  { src: img("posters/roast-logo.jpg"), alt: "Roast coffee house holiday logo redesign, with an ornament for the o and a star on the t", cap: "roast-logo.png", tag: "contest entry" },
];

// group consecutive items of the same series: [{ series, items: [...] }, { items: [single] }, ...]
export function groupPosters(list = SIDE_QUESTS) {
  const groups = [];
  for (const p of list) {
    const last = groups[groups.length - 1];
    if (p.series && last?.series === p.series) last.items.push(p);
    else groups.push({ series: p.series || null, items: [p] });
  }
  return groups;
}

export const SELECTED = ["menkai", "aplus", "umass-design"];

export const bySlug = (slug) => WORKS.find((w) => w.slug === slug);
export const ofKind = (kind) => WORKS.filter((w) => w.kind === kind);
