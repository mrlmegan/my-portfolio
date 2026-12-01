// every project lives here. cards on home / dev / design and each case page
// (work.html?p=<slug>) are all rendered from this list.
//
// card fields:
//   slug, kind ("dev" | "design"), flagship (shown on the home page), title, line,
//   role, team, year, client, disciplines, tags, thumb (custom card image), cover
//
// case study: `sections`, in order. the page numbers them after 01 / introduction.
// a section has a `label` (the small "03 / exploration" line), a `title`, and any of:
//   lead          one larger opening sentence
//   body          paragraphs
//   points        a list · lists: [{ title, items }]
//   compare       [{ topic, before, after }]       before → after cards
//   phones        [{ name, before, after }]         phone screens side by side
//   pages         [{ src, alt }]                    print pages on a rail
//   bento         [[{ src, alt, cap, ar }]]         justified rows, caption under each piece
//   campaigns     [{ name, note, slides }]          every slide of a carousel, in a row
//   reels         [{ src, cap, big }]               videos, one larger
//   series        [{ name, line, tags, widget, data, gallery }]  sub-projects, each with its own piece
//   video         { src, cap }
//   polaroids     [{ src, alt, cap }]
//   thenNow       { then: {...}, now: {...} }
//   specimen      true                              type + colour sheet (this site)
//   devices       [{ src, alt, kind }]               laptop / tablet / phone frames
//   ratios        [{ name, r: [w, h], icon }]       format sizes drawn to scale
//   weights       { title, rows: [[label, mb]] }    bars drawn to scale
//   wip           { title, body }
//   stats         [[number, label]]
//   widget        name of an interactive piece in case.js (data: extra fields for it)

const img = (path) => `assets/img/${path}`;

export const WORKS = [
  {
    slug: "menkai",
    kind: "dev",
    flagship: true,
    title: "menkai website redesign",
    short: "menkai",
    line: "the first website i built for a commercial client, and the redesign i'm building now with what i've learned since.",
    role: "original: freelance web developer · redesign: design and front-end",
    team: "solo",
    year: "2024 · 2026",
    client: "ООО «Мэнкай», novosibirsk",
    disciplines: "front-end development · ui design",
    tags: ["html", "css", "javascript", "react", "vite"],
    thumb: img("thumbs/menkai.jpg"),
    cover: { src: img("menkai/redesign-home.jpg"), alt: "Menkai redesign home page with a yellow mining dump truck" },
    status: "the original site was live from june 2024 to 2026. the redesign is my own unofficial concept and hasn't been deployed for the client.",
    theme: { accent: "#e5342b", variant: "browser" },
    sections: [
      {
        key: "context", label: "context", title: "the problem",
        lead: "a truck dealer with no website, selling to buyers who only ask for a price once they trust you.",
        body: [
          "ооо «мэнкай» sells mining dump trucks, semi-trailers and shipping containers out of novosibirsk. in 2024 they had no website, so i built their first one.",
          "the visitors are quarries, mining companies and logistics firms. prices are given on request, so the site has one job: help a buyer find the right vehicle, then contact sales.",
        ],
      },
      {
        key: "exploration", label: "exploration", title: "what got in the way",
        lead: "two years later, i went back through the original site page by page, looking for what slowed buyers down.",
        compare: [
          { topic: "first screen", before: "a splash screen you had to click through", after: "opens on the trucks and one clear next step" },
          { topic: "contact", before: "a phone number only on the contacts page", after: "“request a price” in the header and on every model, tap-to-call" },
          { topic: "navigation", before: "seven menu links to an “under construction” page", after: "only pages that exist are linked" },
          { topic: "phones", before: "spec tables ran off the screen, under the drawing", after: "specs stack into label / value pairs" },
          { topic: "key numbers", before: "buried in long tables", after: "the 3–4 numbers buyers compare sit at the top" },
          { topic: "type + colour", before: "a latin-only font; red, maroon and yellow competing", after: "one cyrillic typeface (onest), a small token palette" },
          { topic: "images", before: "140 mb of full-size camera photos", after: "44 photos resized to webp: 70 mb → 3.7 mb" },
          { topic: "upkeep", before: "one hand-copied html file per model", after: "one template, driven by a data file" },
        ],
      },
      {
        key: "design", label: "design decisions", title: "design → code",
        lead: "same company, same trucks, same content. what changed is the order things appear in, how buyers reach sales, and how the specs read on a phone.",
        devices: [
          { src: img("menkai/redesign-home.jpg"), alt: "The Menkai redesign home page on a laptop", kind: "laptop" },
          { src: img("menkai/redesign-product-mobile.jpg"), alt: "The Menkai redesign model page on a phone", kind: "phone" },
        ],
        body: ["each page was redesigned in figma first, then built. drag across the screen below to compare 2024 with 2026."],
        widget: "compare",
        phonesTitle: "now, optimized for mobile",
        phonesNote: "the 2024 site wasn't built for phones. the home page opened on a paragraph with no way to reach sales, and on model pages the spec table runs off the screen with the drawing sitting on top of it. the redesign stacks the specs and keeps “request a price” within reach.",
        phones: [
          {
            name: "home",
            before: { src: img("menkai/original-home-mobile.jpg"), alt: "Original 2024 Menkai home page on a phone: a long paragraph over a photo and no contact button" },
            after: { src: img("menkai/redesign-home-mobile.jpg"), alt: "Redesigned Menkai home page on a phone" },
          },
          {
            name: "model page",
            before: { src: img("menkai/original-product-mobile.jpg"), alt: "Original 2024 model page on a phone, with the spec table running off the screen under the drawing" },
            after: { src: img("menkai/redesign-product-mobile.jpg"), alt: "Redesigned Menkai model page on a phone with stacked specs" },
          },
        ],
      },
      {
        key: "print", label: "print", title: "the catalog",
        lead: "the same trucks, on paper.",
        body: ["i also laid out a print catalog for the company: a commercial offer up front, then a page for each model with its photo and spec table, in the brand's red. here are a few of the pages."],
        pages: [
          { src: img("menkai/catalog-1.jpg"), alt: "Catalog cover: Shacman Tongli mining dump trucks" },
          { src: img("menkai/catalog-2.jpg"), alt: "Catalog page: commercial offer with a truck, a semi-trailer and a container" },
          { src: img("menkai/catalog-3.jpg"), alt: "Catalog page: Shacman Tongli 110 dump truck with its spec table" },
          { src: img("menkai/catalog-4.jpg"), alt: "Catalog page: Menkai four-axle container semi-trailer with dimensions and weights" },
          { src: img("menkai/catalog-5.jpg"), alt: "Catalog page: superstructure specification table for a curtain-side trailer" },
        ],
      },
      {
        key: "outcome", label: "outcome", title: "then and now",
        weights: {
          title: "the photos, before and after the pipeline",
          rows: [["every photo, as shot", 140], ["the 44 in use, full size", 70], ["the same 44, resized to webp", 3.7]],
        },
        thenNow: {
          then: {
            year: "2024", name: "the original", stack: "html · css · vanilla js",
            items: [
              "a multi-page product site: catalog, a spec page per model, about and contacts",
              "carousel, hamburger menu and product galleries built from scratch",
              "in use by the company from june 2024 to 2026",
            ],
          },
          now: {
            year: "2026", name: "the redesign", stack: "react 19 · vite · css modules",
            items: [
              "every model lives in one catalog file, pulled out of the old spec tables with a script",
              "an image pipeline (sharp) resizes and converts the original photos",
              "spec mistakes found during the move are noted to confirm with the company, not guessed",
            ],
            stats: [["44", "photos through the pipeline"], ["1", "template for every model"]],
          },
        },
      },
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
    sections: [
      {
        key: "context", label: "context", title: "the brief",
        lead: "one place for both halves of what i do, where the site itself is proof of the code half.",
      },
      {
        key: "design", label: "design decisions", title: "drawn first",
        lead: "a drafting grid, a cursor that snaps to it, and four typefaces with one job each.",
        body: ["every page started as a frame in figma. the build follows the frames, then the details got decided in the browser."],
        figma: [
          { src: img("portfolio/figma-0.jpg"), alt: "Figma frame of the home page hero: &this is my portfolio", cap: "figma · home" },
          { src: img("portfolio/figma-3.jpg"), alt: "Figma frame of a case study page for player select", cap: "figma · case study" },
          { src: img("portfolio/figma-6.jpg"), alt: "Figma frame of the about page with a portrait and quest log", cap: "figma · about" },
        ],
        specimen: true,
      },
      {
        key: "development", label: "development", title: "how it's built",
        lead: "no framework, no build step: it runs straight from github pages.",
        points: [
          "the grid and the snapping cursor are drawn on a canvas",
          "the nav, cards and every case page are rendered from one data file",
          "reduced-motion support, keyboard focus states and alt text throughout",
        ],
        widget: "blueprint",
      },
      {
        key: "responsive", label: "responsive", title: "every screen",
        lead: "checked at 375, 430, 768, 1366 and 1920 pixels wide.",
        devices: [
          { src: img("portfolio/screen-desktop.jpg"), alt: "The portfolio home page on a laptop", kind: "laptop" },
          { src: img("portfolio/screen-tablet.jpg"), alt: "The portfolio home page on a tablet", kind: "tablet" },
          { src: img("portfolio/screen-phone.jpg"), alt: "The portfolio home page on a phone", kind: "phone" },
        ],
      },
      {
        key: "outcome", label: "outcome", title: "outcome",
        body: ["the site you're looking at. the commit history shows how it was built, one section at a time."],
      },
    ],
    gallery: [{ src: img("portfolio/screen-desktop.jpg"), alt: "Portfolio home page", cap: "home" }],
    links: [{ label: "source on github", href: "https://github.com/mrlmegan/my-portfolio" }],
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
    thumb: img("thumbs/aplus.jpg"),
    cover: { src: img("aplus/freeze-1.jpg"), alt: "Beat the freeze carousel cover with icicles hanging from a gutter" },
    theme: { accent: "#f2c94c", variant: "feed" },
    sections: [
      {
        key: "context", label: "context", title: "the problem",
        lead: "bookings depend on timing: gutters before the freeze, windows in summer, lights before the holidays.",
        body: [
          "a+ has cleaned gutters and windows in kamloops since 2008, for homeowners and commercial clients.",
          "i'm their only designer, working remotely from first idea to published post.",
        ],
      },
      {
        key: "design", label: "design decisions", title: "one message per piece",
        lead: "every carousel follows the same five beats: the hook, the problem, the fix, the deadline, the ask.",
        campaigns: [
          {
            name: "beat the freeze", note: "turns “clean your gutters” into a deadline you can see: a thermometer at 0°c.",
            slides: [
              { src: img("aplus/freeze-1.jpg"), alt: "Beat the freeze. Get your gutters cleaned before it freezes.", cap: "the hook" },
              { src: img("aplus/freeze-2.jpg"), alt: "What freezing does to a full gutter: ice dams, sagging gutters, icy walkways", cap: "the problem" },
              { src: img("aplus/freeze-3.jpg"), alt: "One visit. Winter-ready. Checklist of what the cleaning covers", cap: "the fix" },
              { src: img("aplus/freeze-4.jpg"), alt: "Book before we hit 0°C, with a thermometer graphic", cap: "the deadline" },
              { src: img("aplus/freeze-5.jpg"), alt: "Book before it freezes. Call to book", cap: "the ask" },
            ],
          },
          {
            name: "permanent lighting", note: "a new service, so the slides walk from what it is, to proof, to a quote.",
            slides: [
              { src: img("aplus/lighting-1.jpg"), alt: "Permanent outdoor lighting is here", cap: "the hook" },
              { src: img("aplus/lighting-2.jpg"), alt: "Our install, every colour, year-round", cap: "the promise" },
              { src: img("aplus/lighting-3.jpg"), alt: "House lit with permanent lights, before and after", cap: "the proof" },
              { src: img("aplus/lighting-4.jpg"), alt: "Installed by us, trusted by you", cap: "the trust" },
              { src: img("aplus/lighting-5.jpg"), alt: "Scan to get your quote", cap: "the ask" },
            ],
          },
        ],
      },
      {
        key: "exploration", label: "newsletters + posters", title: "the rest of the feed",
        lead: "mailchimp newsletters for seasonal offers, single-message posters, and print.",
        // justified rows: every piece in a row shares a height, keeps its own shape (ar = width / height)
        bento: [
          [
            { src: img("aplus/poster-fire.jpg"), alt: "The fire is out, the dirt isn't. A house under wildfire smoke", cap: "the fire is out, the dirt isn't · the headline does all the work", ar: 1 },
            { src: img("aplus/poster-50-off.jpg"), alt: "Major discount, $50 off all new bookings in August, framed as a price tag", cap: "$50 off in august · the price tag is the frame", ar: 0.8 },
          ],
          [
            { src: img("aplus/poster-sipping-scrubbing.jpg"), alt: "You: sipping. Us: scrubbing. poster", cap: "you: sipping. us: scrubbing. · the joke sells it", ar: 0.8 },
            { src: img("aplus/newsletter-summer-glow-up.jpg"), alt: "Your home's summer glow-up newsletter", cap: "summer glow-up newsletter · one seasonal offer, one button", ar: 0.551 },
            { src: img("aplus/newsletter-fall-refresh.jpg"), alt: "Give your home a fall refresh newsletter", cap: "fall refresh newsletter · before the weather turns", ar: 0.526 },
          ],
          [
            { src: img("aplus/testimonial.jpg"), alt: "Five-star customer review as a story: the crew did a fantastic job", cap: "a five-star review, as a story", ar: 0.563 },
            { src: img("aplus/newsletter-summer-15-off.jpg"), alt: "Summer 15% off newsletter", cap: "15% off · the discount is the headline", ar: 0.575 },
            { src: img("aplus/poster-179.jpg"), alt: "$179 window cleaning poster", cap: "$179 windows · the number is the message", ar: 0.8 },
            { src: img("aplus/newsletter-why-book.jpg"), alt: "Why homeowners book with us newsletter", cap: "why book with us · trust for first-time customers", ar: 0.554 },
            { flip: true, ar: 0.428 },
          ],
          [
            { src: img("aplus/banner-fall.jpg"), alt: "Facebook cover: Don't settle for less than A+, with a squeegee and fall leaves", cap: "facebook cover · fall", ar: 2.278 },
            { src: img("aplus/banner.jpg"), alt: "Facebook cover: Don't settle for less than A+, everyday version", cap: "facebook cover · everyday", ar: 2.278 },
          ],
        ],
        flip: {
          front: { src: img("aplus/door-hanger-front.jpg"), alt: "Door hanger front for light installation" },
          back: { src: img("aplus/door-hanger-back.jpg"), alt: "Door hanger back with contact details" },
          cap: "door hanger for the light install · click to flip",
        },
      },
      {
        key: "reels", label: "reels", title: "four reels, four styles",
        lead: "concept, filming notes, editing and upload, all in capcut.",
        reels: [
          { src: "assets/video/aplus/reel-1.mp4", cap: "emotional storytelling · seasonal" },
          { src: "assets/video/aplus/reel-2.mp4", cap: "service showcase · promo" },
          { src: "assets/video/aplus/reel-3.mp4", cap: "service showcase · intro", big: true },
          { src: "assets/video/aplus/reel-4.mp4", cap: "punchier · trend-based" },
        ],
      },
      {
        key: "outcome", label: "outcome", title: "results",
        body: ["i write separate instagram and facebook copy in meta business suite, use post analytics to decide what to boost and re-share, and keep a bi-weekly publishing cadence through a shared task tracker."],
        stats: [["4,000+", "views on the top reel"], ["1,000", "views in 3 hours on one post, no paid boost"], ["1+", "new piece every two weeks"]],
      },
    ],
  },

  {
    slug: "yearbook",
    kind: "design",
    title: "the asu yearbook",
    line: "two editions for the american school of ulaanbaatar, made as editor-in-chief.",
    role: "yearbook editor-in-chief",
    team: "student media team",
    year: "2023–25",
    disciplines: "editorial design · team lead",
    tags: ["canva", "editorial design", "team lead"],
    cover: { src: img("yearbook/cover.jpg"), alt: "ASU's 2024-2025 yearbook cover, a sticker collage" },
    theme: { accent: "#f2a93b", variant: "book" },
    scrapbook: [
      { src: img("yearbook/book-editors-note.jpg"), alt: "The printed yearbook open to the editor's note and table of contents" },
      { src: img("yearbook/cover.jpg"), alt: "The 2024-25 yearbook cover, a sticker collage" },
      { src: img("yearbook/book-superlatives-1.jpg"), alt: "The printed yearbook open to a page of senior superlatives" },
      { src: img("yearbook/book-homeroom.jpg"), alt: "The printed yearbook open to a homeroom page with taped-on portraits" },
      { src: img("yearbook/homecoming-1.jpg"), alt: "Homecoming dance collage spread" },
      { src: img("yearbook/book-superlatives-2.jpg"), alt: "The printed yearbook open to more superlatives, most likely to start a band" },
    ],
    sections: [
      {
        key: "context", label: "context", title: "the problem",
        lead: "a whole year, every class, club and event, and it still has to feel like one book.",
        body: ["ours was made by students, during the school year, alongside everything else."],
      },
      {
        key: "design", label: "design decisions", title: "the 2024–25 book",
        lead: "a scrapbook: taped-on portraits, ransom-note headers and hand-drawn doodles.",
        body: ["a sticker-collage cover, full-bleed section openers, and collage spreads for events like homecoming and pep rally. flip through some spreads below."],
        points: [
          "editor-in-chief two years running, as part of the digital media program i co-founded",
          "in year two, co-taught 24 students and organized them into four production teams: editing, news video, podcast and yearbook",
        ],
        widget: "book",
      },
      {
        key: "first", label: "the first edition", title: "the 2023–24 book",
        wip: { title: "work in progress", body: "photos of the first edition are coming soon." },
      },
      {
        key: "outcome", label: "outcome", title: "outcome",
        body: ["a 139-page book covering the 2024–25 school year, the second edition i led."],
        stats: [["139", "pages"], ["2", "editions as editor-in-chief"], ["24", "students on the media team"]],
      },
    ],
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
  },

  {
    slug: "umass-design",
    kind: "design",
    flagship: true,
    title: "umass design",
    short: "umass design",
    line: "event graphics and social for a student design club: one visual system, a new theme every event, five formats per graphic.",
    role: "social media coordinator",
    team: "umass design (student organization)",
    year: "2026",
    disciplines: "graphic design · creative direction",
    tags: ["figma", "canva", "mailchimp", "multi-format"],
    thumb: img("thumbs/umass-design.jpg"),
    cover: { src: img("umass/blind-logo-instagram.jpg"), alt: "Blind Logo event Instagram post" },
    theme: { accent: "#9b7fd4", variant: "formats" },
    sections: [
      {
        key: "context", label: "context", title: "the problem",
        lead: "every event has its own theme, and every channel wants a different shape.",
        body: [
          "i own the club's visual identity and event promotion across instagram, linkedin, discord events and the display boards around campus.",
          "that's a 4:5 instagram post, a 5:2 discord banner, a 16:9 linkedin cover, and portrait and landscape campus screens, for every event.",
        ],
        ratios: [
          { name: "instagram post", r: [4, 5], icon: "instagram" },
          { name: "discord event", r: [5, 2], icon: "discord" },
          { name: "linkedin event", r: [16, 9], icon: "linkedin" },
          { name: "campus screen", r: [16, 9], icon: "screen" },
          { name: "cics screen", r: [9, 16], icon: "screen" },
        ],
      },
      {
        key: "design", label: "design decisions", title: "one system, many themes",
        lead: "the idea changes every time. the purple, the mark and the date block don't.",
        body: ["i design each graphic once, then rebuild it for every format instead of cropping, so the title and date stay readable at every size. pick an event and a channel."],
        widget: "formats",
      },
      {
        key: "series", label: "the series", title: "a new idea every event",
        series: [
          {
            name: "industry panel · player select", year: "nov 2026",
            line: "three product designers from ark labs, liberty mutual and pixeledge, announced like a video game character-select screen. one character-file layout, reused for every panelist.",
            tags: ["event campaign", "templating", "pixel art"],
            accent: "#7ab8e8",
            widget: "select",
            data: {
              roster: [
                { src: img("umass/meet-the-panelists.jpg"), alt: "Meet the panelists, player select lineup", cap: "lineup" },
                { src: img("player-select/sahil.jpg"), alt: "Sahil Chaturvedi character file", cap: "1P · sahil" },
                { src: img("player-select/rowena.jpg"), alt: "Rowena Leung character file", cap: "2P · rowena" },
                { src: img("player-select/christiana.jpg"), alt: "Christiana Lee character file", cap: "3P · christiana" },
              ],
              poster: { src: img("player-select/panel.jpg"), alt: "Industry panel poster", cap: "the event poster" },
            },
          },
          {
            name: "$0.00", year: "fall 2026",
            line: "a “free tools for students” post is usually a grid of logos nobody stops for. here every tool became an itemized receipt with a total of $0.00.",
            tags: ["info design", "reusable template", "copywriting"],
            accent: "#f4efe3",
            widget: "deck",
            data: {
              cards: [
                { src: img("zero-dollars/cover.jpg"), alt: "$0.00: design tools every UMass student can claim, with a receipt totalling $0.00", cap: "cover" },
                { src: img("zero-dollars/umass-it.jpg"), alt: "UMass IT receipt: Canva, Adobe Express and LinkedIn Learning, total $0.00", cap: "umass it" },
                { src: img("zero-dollars/figma.jpg"), alt: "Figma for Education receipt, total $0.00", cap: "figma" },
                { src: img("zero-dollars/framer.jpg"), alt: "Framer for Students receipt, total $0.00", cap: "framer" },
                { src: img("zero-dollars/notion.jpg"), alt: "Notion Education Plan receipt, total $0.00", cap: "notion" },
                { src: img("zero-dollars/fontshare.jpg"), alt: "Fontshare receipt, total $0.00", cap: "fontshare" },
                { src: img("zero-dollars/github.jpg"), alt: "GitHub Student Developer Pack receipt, total $0.00", cap: "github" },
              ],
            },
          },
          {
            name: "thanksgiving, in pie charts", year: "nov 2026",
            line: "a light holiday post that still feels like it came from designers: five slides, one pie chart style, so the joke lands as a set.",
            tags: ["carousel", "illustration", "data viz"],
            accent: "#c98bdc",
            widget: "deck",
            data: {
              cards: [
                { src: img("thanksgiving/cover.jpg"), alt: "A designer's Thanksgiving in pie charts", cap: "cover" },
                { src: img("thanksgiving/thankful.jpg"), alt: "What I'm thankful for pie chart", cap: "thankful for" },
                { src: img("thanksgiving/dinner.jpg"), alt: "Thanksgiving dinner conversation pie chart", cap: "dinner talk" },
                { src: img("thanksgiving/leftovers.jpg"), alt: "The leftovers pie chart", cap: "leftovers" },
                { src: img("thanksgiving/semester.jpg"), alt: "What we're thankful for this semester pie chart", cap: "this semester" },
              ],
            },
          },
          {
            name: "lost in translation", year: "nov 2026",
            line: "a design-to-code challenge that pairs designers with developers. one event, three posts: the event, how the challenge works, and who it's for.",
            tags: ["event series", "layout"],
            accent: "#b9a3e8",
            gallery: [
              { src: img("posters/lost-in-translation.jpg"), alt: "Lost in Translation event poster", cap: "1 / the event" },
              { src: img("posters/design-to-code.jpg"), alt: "Design-to-code challenge poster", cap: "2 / the challenge" },
              { src: img("posters/designers-meet-developers.jpg"), alt: "Designers, meet developers poster", cap: "3 / who it's for" },
            ],
          },
          {
            name: "extra posts", year: "fall 2026",
            line: "a workshop poster, the month at a glance, and the post that introduced the new e-board.",
            tags: ["event", "calendar"],
            accent: "#d6c4f5",
            gallery: [
              { src: img("posters/linkedin-clinic.jpg"), alt: "Portfolio and LinkedIn clinic poster", cap: "portfolio + linkedin clinic" },
              { src: img("umass/november.jpg"), alt: "November events calendar post", cap: "november, at a glance" },
              { src: img("umass/e-board.jpg"), alt: "Meet our new e-board post", cap: "meet the e-board" },
            ],
          },
        ],
      },
      {
        key: "reel", label: "motion", title: "a reel for an event that doesn't exist",
        lead: "for my umass design application, i made a short promo reel for a made-up event.",
        video: { src: "assets/video/umass/event-reel.mp4", cap: "event promo reel · made for my application" },
      },
      {
        key: "recaps", label: "recaps", title: "after the event",
        lead: "day-of stories, then a recap carousel once it's over. a few from this semester.",
        polaroids: [
          { src: img("umass/photo-whiteboard-title.jpg"), alt: "UMass Design drawn in bubble letters on a whiteboard" },
          { src: img("umass/photo-ui-talk.jpg"), alt: "A member presenting a slide on UI basics" },
          { src: img("umass/photo-kickoff-screen.jpg"), alt: "The Fall Kickoff graphic on the room's screen" },
          { src: img("umass/photo-whiteboard-2.jpg"), alt: "UMass Design written blind on a whiteboard in red marker" },
          { src: img("umass/photo-groups.jpg"), alt: "Two groups drawing on a whiteboard" },
          { src: img("umass/photo-candy.jpg"), alt: "Bowls of candy set out on a table" },
          { src: img("umass/photo-whiteboard-3.jpg"), alt: "A palette logo drawn on a whiteboard" },
          { src: img("umass/photo-presenting.jpg"), alt: "Two members presenting their whiteboard sketch" },
          { src: img("umass/photo-podium.jpg"), alt: "A member at the podium next to the UMass Design whiteboard" },
          { src: img("umass/photo-drawing.jpg"), alt: "A student drawing a logo on the whiteboard" },
        ],
      },
      {
        key: "outcome", label: "outcome", title: "results",
        body: [
          "i run the club's instagram end to end (feed posts, day-of stories, recap carousels and reposts from partner clubs) and produce a weekly mailchimp newsletter for events and free software for designers.",
          "cross-posting into other relevant discord servers reached students outside the club.",
        ],
        stats: [["4", "channels per event"], ["5", "formats per graphic"], ["1", "newsletter a week"]],
      },
    ],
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
  },
];

export const FLAGSHIPS = () => WORKS.filter((w) => w.flagship);
export const bySlug = (slug) => WORKS.find((w) => w.slug === slug);
export const ofKind = (kind) => WORKS.filter((w) => w.kind === kind);
