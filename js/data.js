// every project lives here. cards on home / dev / design and each case page
// (work.html?p=<slug>) are all rendered from this list.
//
// card fields:
//   slug, kind ("dev" | "design"), flagship (shown on the home page), title, line,
//   role, team, year, client, disciplines, tags, cover, compare (two-image card)
//
// case study: `sections` in a fixed order. leave a section out if it doesn't apply.
//   context      the problem: what existed, who it was for
//   exploration  research, references, direction
//   design       visual + interaction decisions
//   development  how it was built
//   outcome      results, what changed, what's next
// each section: { title, body: [paragraphs], points: [...], pointsTitle, lists: [{ title, items }],
//                 table: [[before, after]], tableHead: [a, b], gallery: [...], links: [slugs],
//                 stats: [[number, label]], widget: true (the project's interactive piece goes here) }
// the case page numbers whichever sections exist: 01 introduction, then 02, 03...

const img = (path) => `assets/img/${path}`;

export const WORKS = [
  {
    slug: "menkai",
    kind: "dev",
    flagship: true,
    title: "menkai — website redesign",
    short: "menkai",
    line: "the first website i built for a commercial client, and the redesign i'm building now with what i've learned since.",
    role: "original: freelance web developer · redesign: design and front-end",
    team: "solo",
    year: "2024 · 2026",
    client: "ООО «Мэнкай», novosibirsk",
    disciplines: "front-end development · ui design",
    tags: ["html", "css", "javascript", "react", "vite"],
    cover: { src: img("menkai/redesign-home.jpg"), alt: "Menkai redesign home page with a yellow mining dump truck" },
    compare: {
      before: { src: img("menkai/home.jpg"), alt: "Original Menkai home page from 2024", label: "original · 2024 · shipped" },
      after: { src: img("menkai/redesign-home.jpg"), alt: "Menkai redesign home page", label: "redesign · 2026 · concept" },
    },
    status:
      "the original site was live for the company from june 2024 to 2026. the redesign is an unofficial concept i'm building on my own. it hasn't been deployed for the client.",
    theme: { accent: "#e5342b", variant: "browser" },
    sections: {
      context: {
        title: "the problem",
        body: [
          "ооо «мэнкай» is a novosibirsk dealer of mining dump trucks, semi-trailers and shipping containers. in 2024 they had no website, so i built their first one.",
          "the people visiting are business buyers: quarries, mining companies and logistics firms. prices are only given on request, so the site has one job: help a buyer find the right vehicle, then contact sales.",
        ],
      },
      development: {
        title: "then and now",
        body: ["the first site was hand-coded with no framework or template. the redesign keeps the same content but moves it onto a component setup that one person can maintain."],
        lists: [
          {
            title: "original · 2024 · html, css, vanilla js",
            items: [
              "a multi-page product site: catalog navigation, a spec page for each model, about and contacts pages",
              "an auto-advancing image carousel, a responsive hamburger menu and product galleries generated from a javascript data map, all built from scratch",
              "an animated intro that transitions into the home page",
            ],
          },
          {
            title: "redesign · 2026 · react 19 + vite",
            items: [
              "react router for pages, css modules on top of design tokens",
              "every model lives in one catalog file, extracted from the old html spec tables with a script",
              "an image pipeline (sharp) that resizes and converts the original photos",
            ],
          },
        ],
      },
      exploration: {
        title: "what got in the way",
        body: ["coming back to it two years later, i went through the original page by page. this is what was slowing buyers down, and what the redesign does instead."],
        tableHead: ["original · 2024", "redesign"],
        table: [
          ["a splash screen you had to click before seeing anything", "the home page opens on the product and a clear next step"],
          ["no phone number or call to action outside the contacts page", "\"request a price\" in the header and on every product page; phone numbers are tap-to-call"],
          ["seven menu items led to an \"under construction\" page", "only pages that exist are linked"],
          ["spec tables overflowed on phones and the drawing covered them", "mobile-first layout; specs stack into label/value pairs"],
          ["key numbers buried in long tables", "the 3–4 numbers buyers compare first sit at the top of each model page"],
          ["a latin-only font declared but never loaded; red, maroon and yellow competing", "one cyrillic typeface (onest) and a small token-based palette"],
          ["140 mb of full-size camera photos", "44 images resized to webp: 70 mb of originals → 3.7 mb"],
          ["one hand-copied html file per model", "one template driven by a data file"],
        ],
      },
      design: {
        title: "design → code",
        body: [
          "i redesigned the pages in figma first, then built them. same company, same trucks, same content: the changes are in hierarchy, contact paths and how the specs read on a phone.",
          "drag the handle to compare the shipped 2024 page with the redesign.",
        ],
        widget: true,
      },
      outcome: {
        title: "where it stands",
        body: [
          "the original site did its job: the company used it from june 2024 to 2026. the redesign is in progress as a personal concept.",
          "moving the content over also turned up mistakes in the old spec tables, like dimensions copied into the wrong rows. i've noted those to confirm with the company rather than guessing.",
        ],
        stats: [["2024–26", "original site in use"], ["70 → 3.7 mb", "images, after the pipeline"], ["1", "template for every model"]],
      },
    },
    gallery: [
      { src: img("menkai/home.jpg"), alt: "Original Menkai home page", cap: "original · home" },
      { src: img("menkai/redesign-home.jpg"), alt: "Redesigned Menkai home page", cap: "redesign · home" },
      { src: img("menkai/product.jpg"), alt: "Original Shacman Tongli 110A spec page", cap: "original · model page" },
      { src: img("menkai/redesign-product.jpg"), alt: "Redesigned Shacman Tongli 110A model page", cap: "redesign · model page" },
    ],
    pairs: [
      {
        name: "home",
        before: img("menkai/home.jpg"), beforeAlt: "Original 2024 Menkai home page",
        after: img("menkai/redesign-home.jpg"), afterAlt: "Redesigned Menkai home page with a request-a-price button in the header",
      },
      {
        name: "model page",
        before: img("menkai/product.jpg"), beforeAlt: "Original 2024 spec page for the Shacman Tongli 110A",
        after: img("menkai/redesign-product.jpg"), afterAlt: "Redesigned Shacman Tongli 110A page with key numbers at the top",
      },
    ],
    phones: [
      { src: img("menkai/redesign-home-mobile.jpg"), alt: "Redesigned Menkai home page on a phone", cap: "redesign · home · phone" },
      { src: img("menkai/redesign-product-mobile.jpg"), alt: "Redesigned Menkai model page on a phone", cap: "redesign · model page · phone" },
    ],
    widget: "compare",
  },

  {
    slug: "aplus",
    kind: "design",
    flagship: true,
    title: "a+ gutter & window cleaning",
    short: "a+",
    line: "seasonal campaigns, reels, newsletters and print for a local service business in kamloops, bc.",
    role: "marketing graphic designer · solo designer and content producer",
    team: "solo, remote",
    year: "2026",
    client: "a+ gutter & window cleaning, kamloops",
    disciplines: "marketing · digital design",
    tags: ["canva", "capcut", "mailchimp", "meta business suite", "print"],
    cover: { src: img("aplus/freeze-1.jpg"), alt: "Beat the freeze carousel cover with icicles hanging from a gutter" },
    theme: { accent: "#f2c94c", variant: "feed" },
    sections: {
      context: {
        title: "the problem",
        body: [
          "a+ is a local gutter and window cleaning business that has served kamloops since 2008. their customers are homeowners and commercial clients, and most bookings depend on timing: gutters before the freeze, windows in summer, lights before the holidays.",
          "i'm their only designer, working remotely from first idea to published post.",
        ],
      },
      design: {
        title: "one message per piece",
        body: [
          "every poster, slide and newsletter is built around one message you can read at a glance. the carousels follow the same shape each time: the hook, the problem, the fix, the deadline, the ask.",
          "switch between the two campaigns below, flip the door hanger, and play the reels.",
        ],
        points: [
          "beat the freeze: turns a vague \"clean your gutters\" into a deadline people can see, with a thermometer at 0°c",
          "permanent lighting: a new service, so the slides walk from what it is to proof to a quote",
          "reels in four styles: emotional and seasonal, a service showcase, an intro to the business, and a punchier trend-based cut",
        ],
        widget: true,
      },
      exploration: {
        title: "newsletters and posters",
        body: ["mailchimp newsletters for seasonal offers, and single-message posters for the feed."],
        gallery: [
          { src: img("aplus/newsletter-summer-glow-up.jpg"), alt: "Your home's summer glow-up newsletter", cap: "newsletter · summer glow-up" },
          { src: img("aplus/newsletter-fall-refresh.jpg"), alt: "Give your home a fall refresh newsletter", cap: "newsletter · fall refresh" },
          { src: img("aplus/newsletter-summer-15-off.jpg"), alt: "Summer 15% off newsletter", cap: "newsletter · 15% off" },
          { src: img("aplus/newsletter-why-book.jpg"), alt: "Why homeowners book with us newsletter", cap: "newsletter · why book with us" },
          { src: img("aplus/poster-sipping-scrubbing.jpg"), alt: "You: sipping. Us: scrubbing. poster", cap: "poster" },
          { src: img("aplus/poster-179.jpg"), alt: "$179 window cleaning poster", cap: "poster" },
        ],
      },
      outcome: {
        title: "results",
        body: [
          "i write separate instagram and facebook copy in meta business suite, use post analytics to decide what to boost and re-share, and keep a bi-weekly publishing cadence through a shared task tracker.",
        ],
        stats: [["4,000+", "views on the top reel"], ["1,000", "views in 3 hours on one poster, no paid boost"], ["1+", "new piece every two weeks"]],
      },
    },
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
    flagship: true,
    title: "umass design",
    short: "umass design",
    line: "event graphics and social for a student design club: one visual system, many themes, five formats per event.",
    role: "social media coordinator",
    team: "umass design (student organization)",
    year: "2026",
    disciplines: "graphic design · creative direction",
    tags: ["figma", "canva", "mailchimp", "multi-format"],
    cover: { src: img("umass/blind-logo-instagram.jpg"), alt: "Blind Logo event Instagram post" },
    theme: { accent: "#9b7fd4", variant: "formats" },
    sections: {
      context: {
        title: "the problem",
        body: [
          "i own the club's visual identity and event promotion across four channels: instagram, linkedin, discord events and the display boards around campus.",
          "every event has its own theme, and every channel wants a different shape: a 4:5 instagram post, a 5:2 discord banner, a 16:9 linkedin cover, and portrait and landscape campus screens.",
        ],
      },
      design: {
        title: "one system, many themes",
        body: [
          "each event gets its own idea: a character-select screen, itemized receipts, pie charts, a blindfolded bust. what stays fixed is the club's purple palette, the umass design mark, and the same date, time and room block, so a post reads as ours before you've read it.",
          "i design each graphic once in figma or canva, then rebuild it for every format instead of cropping, so the title and date stay readable at every size. pick an event and a channel below.",
        ],
        widget: true,
      },
      exploration: {
        title: "event graphics",
        body: ["some of the series i've made for the club. each one has its own page."],
        links: ["player-select", "zero-dollars", "thanksgiving"],
      },
      outcome: {
        title: "results",
        body: [
          "i run the club's instagram end to end (feed posts, day-of stories, recap carousels and reposts from partner clubs) and produce a weekly mailchimp newsletter for events and free software for designers.",
          "cross-posting into other relevant discord servers reached students outside the club.",
        ],
        stats: [["3", "events promoted this semester"], ["4", "channels per event"], ["5", "formats per graphic"]],
      },
    },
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
    team: "student media team",
    year: "2024–25",
    disciplines: "editorial design · team lead",
    tags: ["canva", "editorial design", "team lead"],
    cover: { src: img("yearbook/cover.jpg"), alt: "ASU's 2024-2025 yearbook cover, a sticker collage" },
    theme: { accent: "#f2a93b", variant: "book" },
    sections: {
      context: {
        title: "the problem",
        body: ["a school yearbook has to cover a whole year, every class, club and event, and still feel like one book. ours was made by students, during the school year, alongside everything else."],
      },
      design: {
        title: "the book",
        body: ["a sticker-collage cover, full-bleed section openers, and collage spreads for events like homecoming and pep rally. flip through some spreads below."],
        points: [
          "editor-in-chief two years running, as part of the digital media program i co-founded",
          "in year two, co-taught 24 students and organized them into four production teams: editing, news video, podcast and yearbook",
        ],
        widget: true,
      },
      outcome: {
        title: "outcome",
        body: ["a 139-page book covering the 2024–25 school year, the second edition i led."],
        stats: [["139", "pages"], ["2", "editions as editor-in-chief"], ["24", "students on the media team"]],
      },
    },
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
    disciplines: "event campaign · templating",
    tags: ["event campaign", "templating", "pixel art"],
    cover: { src: img("player-select/lineup.jpg"), alt: "Meet the panelists, player select lineup" },
    theme: { accent: "#48c2be", variant: "arcade" },
    sections: {
      context: {
        title: "the problem",
        body: ["umass design hosted an industry panel with three product designers from ark labs, liberty mutual and pixeledge. panel announcements usually look the same: a row of headshots and job titles."],
      },
      design: {
        title: "the idea",
        body: ["i borrowed the most familiar \"meet the cast\" screen there is, the video game character select, and made each panelist a playable character with a pixel avatar. try it below."],
        points: ["one character-file layout, reused for every panelist, so the posts read as a series and each new one took minutes"],
        widget: true,
      },
      outcome: {
        title: "outcome",
        body: ["one poster, one lineup and three character files, all from a single template."],
        stats: [["1", "template"], ["3", "character files"], ["5", "posts"]],
      },
    },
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
    disciplines: "information design",
    tags: ["info design", "reusable template", "copywriting"],
    cover: { src: img("zero-dollars/cover.jpg"), alt: "$0.00 design tools every UMass student can claim" },
    theme: { accent: "#f4efe3", variant: "receipt" },
    sections: {
      context: {
        title: "the problem",
        body: ["a \"free tools for students\" post is usually a grid of logos nobody stops for. the point was that every one of these is free for umass students."],
      },
      design: {
        title: "the format is the punchline",
        body: ["each tool became an itemized receipt with a total of $0.00. one receipt layout, six sets of data: umass it, figma, framer, notion, fontshare and github. ring some up below."],
        widget: true,
      },
      outcome: { title: "outcome", body: ["a seven-slide carousel built from one reusable template."] },
    },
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
    disciplines: "illustration · data viz",
    tags: ["carousel", "illustration", "data viz"],
    cover: { src: img("thanksgiving/cover.jpg"), alt: "A designer's Thanksgiving in pie charts" },
    theme: { accent: "#c98bdc", variant: "deck" },
    sections: {
      context: { title: "the brief", body: ["a light, seasonal post for the club's feed that still feels like it came from designers."] },
      design: {
        title: "the idea",
        body: ["five slides, each one a pie chart about thanksgiving: what we're thankful for, dinner conversation, the leftovers, and the semester so far. one chart style across every slide, so the joke lands as a set. deal the deck below."],
        widget: true,
      },
      outcome: { title: "outcome", body: ["a five-slide carousel for thanksgiving."] },
    },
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
    role: "design and development",
    team: "solo",
    year: "2026",
    disciplines: "front-end development · interface design",
    tags: ["figma", "html", "css", "javascript"],
    cover: { src: img("portfolio/home.jpg"), alt: "This portfolio's home page" },
    theme: { accent: "#ea9cc4", variant: "blueprint" },
    sections: {
      context: { title: "the brief", body: ["one place for both halves of what i do, where the site itself is proof of the code half."] },
      design: {
        title: "decisions",
        body: ["designed in figma first: a drafting grid, a coordinate cursor that snaps to it, pixel and script type against a plain sans, and pink, mint and charcoal. turn on blueprint mode below to see every box this page is made of."],
        widget: true,
      },
      development: {
        title: "how it's built",
        points: [
          "the grid and the snapping cursor are drawn on a canvas",
          "the nav, cards and every case page are rendered from one data file",
          "no dependencies, so it runs straight from github pages",
          "reduced-motion support, keyboard focus states and alt text throughout",
        ],
      },
      outcome: { title: "outcome", body: ["the site you're looking at. the commit history shows how it was built, one section at a time."] },
    },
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

export const FLAGSHIPS = () => WORKS.filter((w) => w.flagship);
export const bySlug = (slug) => WORKS.find((w) => w.slug === slug);
export const ofKind = (kind) => WORKS.filter((w) => w.kind === kind);
