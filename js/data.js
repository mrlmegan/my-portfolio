// every project lives here. cards on home / dev / design and each case page
// (<slug>.html, written by tools/pages.mjs) are all rendered from this list.
//
// card fields:
//   slug, kind ("dev" | "design"), flagship (shown on the home page), title, line,
//   role, year, client, tags, thumb (custom card image), cover
//   custom: the name of a module in js/ that renders the whole case page itself
//
// case study: `sections`, in order. each project tells its own story, so there's no fixed
// template: dev work leads with the problem and the engineering, design work with the
// thinking behind it. a section has an optional `label`, a `title`, and any of:
//   lead          one larger opening sentence
//   body          paragraphs
//   points        a list
//   code          { file, text }                    a short code excerpt
//   steps         [{ title, text }]                 a numbered process
//   compare       [{ topic, before, after }]        before → after cards
//   phones        [{ name, before, after }]         phone screens side by side
//   pages         [{ src, alt }]                    print pages, fanned out
//   bento         [[{ src, alt, cap, ar }]]         justified rows, caption under each piece
//   campaigns     [{ name, note, slides }]          every slide of a carousel, in a row
//   reels         [{ src, cap, big }]               videos, one larger
//   series        [{ name, line, tags, widget, data, gallery }]  sub-projects, each with its own piece
//   video         { src, cap }
//   polaroids     [{ src, alt }]
//   thenNow       { then: {...}, now: {...} }
//   specimen      true                              type + colour sheet (this site)
//   figma         [{ src, alt, cap }]               design frames
//   devices       [{ src, alt, kind }]              laptop / tablet / phone frames
//   ratios        [{ name, r: [w, h], icon }]       format sizes drawn to scale
//   weights       { title, rows: [[label, mb]] }    bars drawn to scale
//   wip           { title, body }
//   stats         [[number, label]]
//   widget        name of an interactive piece in case.js (data: extra fields for it)
// blocks render in the order they're written.

const img = (path) => `assets/img/${path}`;

export const WORKS = [
  {
    slug: "menkai",
    kind: "dev",
    flagship: true,
    title: "menkai website redesign",
    short: "menkai",
    line: "a truck dealer's first website, rebuilt two years later in react.",
    role: "original: freelance web developer · redesign: design and front-end",
    year: "2024 · 2026",
    client: "ООО «Мэнкай», novosibirsk",
    tags: ["react 19", "vite", "css modules", "sharp"],
    thumb: img("thumbs/menkai.jpg"),
    cover: { src: img("menkai/redesign-home.jpg"), alt: "Menkai redesign home page with a yellow mining dump truck" },
    status: "the original site was live from june 2024 to 2026. the redesign is my own unofficial concept and hasn't been deployed for the client.",
    theme: { accent: "#e5342b", variant: "browser" },
    sections: [
      {
        key: "brief", label: "the brief", title: "a dealer with no website.",
        lead: "buyers are quarries and logistics firms. prices are on request, so the site has one job: show the right truck, then get the buyer to sales.",
        body: ["in 2024 i hand-coded the company's first site in html, css and vanilla javascript. two years later i went back to rebuild it with what i've learned since."],
      },
      {
        key: "design", label: "design → code", title: "same trucks, clearer path.",
        lead: "each page was redesigned in figma first, then built. drag across the screen to compare 2024 with 2026.",
        widget: "compare",
      },
      {
        key: "mobile", label: "mobile", title: "now, built for a phone first.",
        lead: "the 2024 spec table ran off the screen with the drawing on top of it. the redesign was laid out for the phone first, then widened.",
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
        points: [
          "each spec group is a native <code>&lt;details&gt;</code> element with the first one open, so long spec tables collapse without any javascript",
          "spec rows are a two-column css grid (label <code>minmax(10rem, 1fr)</code>, value <code>2fr</code>) that drops to one column under 600px",
          "on desktop the model summary and the drawing stay sticky while you scroll the specs. under 900px they unstick and the drawing moves above the list",
          "the nav folds into a menu at 860px, and every button is at least 2.75rem (44px) tall",
          "phone numbers turn into <code>tel:</code> links through one helper. “request a price” opens an email with the model name already in the subject",
          "type sizes and gutters use <code>clamp()</code>, so nothing jumps between breakpoints",
        ],
      },
      {
        key: "audit", label: "audit", title: "what slowed buyers down",
        lead: "i went back through the 2024 site page by page. open any card to see the problem in the original.",
        compare: [
          {
            topic: "first screen", before: "a splash screen you had to click through", after: "opens on the trucks and one clear next step",
            detail: {
              media: [
                { kind: "img", label: "2024", src: img("menkai/original-splash.jpg"), alt: "The 2024 splash screen: a spinning logo you click to enter",
                  notes: [{ t: "a spinning logo. you click anywhere to enter", y: 30 }, { t: "nothing about trucks yet", y: 72 }] },
                { kind: "img", label: "2026", src: img("menkai/redesign-home.jpg"), alt: "The redesigned home page opening on a dump truck",
                  notes: [{ t: "the product, straight away", y: 35 }, { t: "two buttons: see the trucks, ask for a price", y: 68 }] },
              ],
            },
          },
          {
            topic: "contact", before: "a phone number only on the contacts page", after: "“request a price” in the header and on every model, tap-to-call",
            detail: {
              media: [
                { kind: "img", label: "2024", src: img("menkai/home.jpg"), alt: "The 2024 home page header with no phone number",
                  notes: [{ t: "no phone, no way to ask for a price", y: 6 }] },
                { kind: "img", label: "2026", src: img("menkai/redesign-home.jpg"), alt: "The redesigned header with a phone number and a request-a-price button",
                  notes: [{ t: "phone + “request a price” in every header", y: 6 }] },
              ],
            },
          },
          {
            topic: "navigation", before: "menu links to an “under construction” page", after: "only pages that exist are linked",
            detail: {
              media: [
                { kind: "code", label: "2024", file: "main.html, the menu", text: `<li><a href="emptypages/underconstructionpage.html">Бортовой</a></li>
<li><a href="emptypages/underconstructionpage.html">Тягачи</a></li>
<li><a href="emptypages/underconstructionpage.html">Спецтехника</a></li>
<li><a href="emptypages/underconstructionpage.html">Запчасти</a></li>
<li><a href="emptypages/underconstructionpage.html">Сервис</a></li>
<li><a href="emptypages/underconstructionpage.html">Дилеры</a></li>`,
                  notes: [{ t: "six menu items, one destination", y: 45 }] },
                { kind: "img", label: "2024", src: img("menkai/original-under-construction.jpg"), alt: "The 2024 page in development screen",
                  notes: [{ t: "“page in development”, wherever you clicked", y: 45 }] },
              ],
            },
          },
          {
            topic: "phones", before: "spec tables ran off the screen, under the drawing", after: "specs stack into label / value pairs",
            detail: {
              phone: true,
              media: [
                { kind: "img", label: "2024", src: img("menkai/original-product-mobile.jpg"), alt: "The 2024 model page on a phone",
                  notes: [{ t: "the drawing sits on top of the table", y: 74 }, { t: "the table runs off the right edge", y: 96 }] },
                { kind: "img", label: "2026", src: img("menkai/redesign-product-mobile.jpg"), alt: "The redesigned model page on a phone",
                  notes: [{ t: "key numbers first", y: 66 }, { t: "the button stays in reach", y: 92 }] },
              ],
            },
          },
          {
            topic: "key numbers", before: "buried in long tables", after: "the 3–4 numbers buyers compare sit at the top",
            detail: {
              media: [
                { kind: "img", label: "2024", src: img("menkai/product.jpg"), alt: "The 2024 spec page, a long table",
                  notes: [{ t: "the numbers that matter are somewhere in here", y: 44 }] },
                { kind: "img", label: "2026", src: img("menkai/redesign-product.jpg"), alt: "The redesigned model page with four key numbers under the title",
                  notes: [{ t: "weight, power, wheels, engine: up top", y: 44 }] },
              ],
            },
          },
          {
            topic: "type + colour", before: "a latin-only font; red, maroon and yellow competing", after: "one cyrillic typeface (onest), a small token palette",
            detail: {
              media: [
                { kind: "code", label: "2024", file: "style.css, excerpts", text: `* {
    font-family: 'Poppins', sans-serif;
}
.nav-menu .nav-item .nav-link {
    color: red;
}
label h1 {
    color: #fb0100;
}
th {
    background-color: rgb(138, 46, 46);
}`,
                  notes: [{ t: "declared, never loaded, and no cyrillic anyway", y: 10 }, { t: "three different reds", y: 62 }] },
                { kind: "code", label: "2026", file: "src/styles/tokens.css, excerpt", text: `:root {
  --brand: #d71920;
  --brand-strong: #b5141a;
  --ink: #16181b;
  --paper: #f6f5f2;
  --font-sans: 'Onest Variable', system-ui, sans-serif;
}`,
                  notes: [{ t: "one red, about 5.2:1 against white text", y: 22 }, { t: "onest covers cyrillic", y: 80 }] },
              ],
            },
          },
          {
            topic: "images", before: "140 mb of full-size camera photos", after: "44 photos resized to webp: 70 mb → 3.7 mb",
            detail: {
              media: [
                { kind: "code", label: "2024", file: "pics/, the largest files", text: `22.2 MB  slideshow/dumptruckvid.mp4
 7.0 MB  …/dumptruckthree.JPG
 6.7 MB  slideshow/slideshow5.jpg
 6.7 MB  …/semitrailer8.jpg
 6.7 MB  …/aboutuspic2.jpg
──────
145.7 MB in 94 files`,
                  notes: [{ t: "straight off the camera", y: 30 }, { t: "all of it downloaded by a phone", y: 88 }] },
                { kind: "code", label: "2026", file: "scripts/optimize-images.mjs", text: `const settingsFor = (out) => {
  if (out.startsWith('schematics/')) return { width: 1600, quality: 90 }
  if (out === 'site/logo.webp') return { width: 240, quality: 90 }
  if (out.startsWith('site/hero')) return { width: 2400, quality: 72 }
  return { width: 1600, quality: 74 }
}`,
                  notes: [{ t: "drawings keep more detail", y: 20 }, { t: "everything else: 1600px, quality 74", y: 80 }] },
              ],
            },
          },
          {
            topic: "upkeep", before: "one hand-copied html file per model", after: "one template, driven by a data file",
            detail: {
              media: [
                { kind: "code", label: "2024", file: "dumptrucks110a.html (391 lines)", text: `<table class="squished-table">
    <tr>
        <th>Brand</th>
        <td>SHACMAN TONGLI</td>
    </tr>
    <tr>
        <th>Модель</th>
        <td>STL-DK110A</td>
    </tr>
    …`,
                  notes: [{ t: "every row typed by hand, in every model's file", y: 50 }] },
                { kind: "code", label: "2026", file: "src/data/catalog.json, one entry", text: `{
  "slug": "shacman-tongli-110",
  "model": "STL-DK110",
  "keySpecs": ["Полная масса", "Мощность двигателя", …],
  "specGroups": [
    { "title": "Основные характеристики", "rows": [ … ] }
  ]
}`,
                  /*notes: [{ t: "the page is a template; this is all a model needs", y: 30 }, { t: "key numbers point at rows, never copies", y: 50 }] }, */
                  notes: [{ t: "the page is a template; this is all a model needs", y: 24 }, { t: "key numbers point at rows, never copies", y: 66 }] },
              ],
            },
          },
        ],
      },
      {
        key: "architecture", label: "architecture", title: "data, not pages.",
        lead: "each product page used to be its own hand-copied html file of 250–400 lines. now all eight models share one template and one json file.",
        points: [
          "react 19 and vite, react router for pages, css modules on top of one token file for colour, type and spacing",
          "a script pulled every model out of the old html spec tables into <code>catalog.json</code>. a model page is <code>Product.jsx</code> plus one entry",
          "the headline numbers are stored as labels and looked up in the full spec sheet, so they can never disagree with the table",
          "after each build, <code>index.html</code> is copied to <code>404.html</code> so client-side routes survive a refresh on github pages",
        ],
        code: {
          file: "src/lib/catalog.js, condensed",
          text: `// key numbers are labels, looked up in the full sheet
const keySpecs = (product) =>
  product.keySpecs.map((label) => findSpec(product, label))`,
        },
      },
      {
        key: "performance", label: "performance", title: "140 mb → 3.7 mb.",
        weights: {
          title: "the photos, before and after the pipeline",
          rows: [["every photo, as shot", 140], ["the 44 in use, full size", 70], ["the same 44, resized to webp", 3.7]],
        },
        points: [
          "a node script runs every original through <code>sharp</code>, with settings per type: photos at 1600px and quality 74, the hero at 2400px and 72, line drawings at 1600px and 90",
          "<code>.rotate()</code> respects each camera's orientation flag, and nothing is ever enlarged",
          "a manifest maps every output file to its original, so the whole set rebuilds with one command",
        ],
      },
      {
        key: "outcome", label: "then and now", title: "two versions, two years apart.",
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
              "one template and one data file for all eight models",
              "mobile-first layouts and a contact path on every page",
              "spec mistakes found during the move are noted to confirm with the company, not guessed",
            ],
            stats: [["44", "photos through the pipeline"], ["1", "template for every model"]],
          },
        },
      },
      {
        key: "print", label: "also", title: "the print catalog",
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
    ],
    pairs: [
      {
        name: "home",
        before: img("menkai/home.jpg"), beforeAlt: "Original 2024 Menkai home page",
        after: img("menkai/redesign-home.jpg"), afterAlt: "Redesigned Menkai home page with a request-a-price button in the header",
      },
      {
        name: "spec sheet",
        before: img("menkai/product-specs.jpg"), beforeAlt: "The 2024 spec page for the Shacman Tongli 110A: long maroon tables, one after another",
        after: img("menkai/redesign-product-specs.jpg"), afterAlt: "The redesigned spec sheet: groups that fold open, with the drawing beside them",
      },
    ],
  },

  {
    slug: "little-desk",
    kind: "dev",
    flagship: true,
    title: "the little desk",
    short: "little desk",
    line: "a study planner disguised as a cozy pixel room. it plans your week around when you're free, then learns how long things really take you.",
    role: "design and development",
    year: "2026",
    tags: ["electron", "react", "three.js", "typescript"],
    // the repo's history only starts when it moved to github, so the page says how long it really took
    timeline: "built through november 2026, three versions in. on github since december.",
    thumb: img("thumbs/little-desk.jpg"),
    cover: { src: img("little-desk/desk-night.png"), alt: "The little desk at night: an old computer, a lamp, a radio and a calendar in front of a window onto city lights" },
    status: "out now on itch.io. free, for windows.",
    theme: { accent: "#ffb35c", variant: "desk" },
    links: [
      { label: "download for windows", href: "https://mrlmegan.itch.io/the-little-desk", fill: true },
      { label: "source on github", href: "https://github.com/mrlmegan/the-little-desk-app" },
    ],
    // this one brings its own page (js/desk.js) instead of the section template
    custom: "desk",
    // a screen recording in assets/img/little-desk/, shown under the desk
    video: "demo.mp4",
    sections: [],
  },
  {
    slug: "portfolio",
    kind: "dev",
    title: "this portfolio",
    line: "designed in figma, hand-coded with no framework and no build step.",
    role: "design and development",
    year: "2026",
    tags: ["html", "css", "javascript", "canvas"],
    cover: { src: img("portfolio/home.jpg"), alt: "This portfolio's home page" },
    theme: { accent: "#ea9cc4", variant: "blueprint" },
    sections: [
      {
        key: "design", label: "design", title: "drawn first.",
        lead: "every page started as a frame in figma: a drafting grid, a cursor that snaps to it, and four typefaces with one job each.",
        figma: [
          { src: img("portfolio/figma-0.jpg"), alt: "Figma frame of the home page hero: &this is my portfolio", cap: "figma · home" },
          { src: img("portfolio/figma-3.jpg"), alt: "Figma frame of a case study page for player select", cap: "figma · case study" },
          { src: img("portfolio/figma-6.jpg"), alt: "Figma frame of the about page with a portrait and quest log", cap: "figma · about" },
        ],
        specimen: true,
      },
      {
        key: "grid", label: "the grid", title: "a cursor that snaps.", split: "below",
        lead: "the drafting grid and the cursor are drawn on two canvases, not the dom.",
        widget: "cursor",
        points: [
          "one canvas sits behind the page, the other on top with <code>pointer-events: none</code>, so the cursor never blocks a click",
          "28px cells with a stronger line every fourth; lines near the pointer brighten",
          "the cursor snaps to the nearest grid point and prints its x / y. <code>mix-blend-mode: difference</code> keeps it visible over light images",
          "it only replaces the cursor on a mouse or trackpad (<code>pointer: fine</code>). touch screens behave normally",
          "both canvases scale with <code>devicePixelRatio</code>, capped at 2 to keep redraws cheap",
        ],
      },
      {
        key: "architecture", label: "architecture", title: "one data file.",
        lead: "no framework, no build step. github pages serves the repo exactly as it is.",
        points: [
          "every card and case page is rendered from <code>data.js</code>. a case study is an ordered list of sections, and each section an ordered list of blocks",
          "plain es modules: the entry script loads only what the page needs",
          "the 404 page writes its own <code>&lt;base&gt;</code> so styles and links resolve at any depth",
          "scroll reveals have a failsafe: if the scripts haven't started within 2.5 seconds, everything shows",
          "reduced-motion support, visible focus states and alt text throughout",
        ],
        code: {
          file: "js/case.js, condensed",
          text: `// blocks render in the order they're written
Object.keys(section)
  .filter((key) => BLOCKS[key])
  .map((key) => BLOCKS[key]())`,
        },
      },
      {
        key: "blueprint", label: "blueprint", title: "every box, outlined.",
        lead: "turn on blueprint mode to see the boxes this page is built from: every section, card and block, outlined as the browser lays it out.",
        widget: "blueprint",
      },
      {
        key: "responsive", label: "responsive", title: "every screen.",
        lead: "checked at 375, 430, 768, 1024, 1366 and 1920 pixels wide.",
        devices: [
          { src: img("portfolio/screen-desktop.jpg"), alt: "The portfolio home page on a laptop", kind: "laptop" },
          { src: img("portfolio/screen-tablet.jpg"), alt: "The portfolio home page on a tablet", kind: "tablet" },
          { src: img("portfolio/screen-phone.jpg"), alt: "The portfolio home page on a phone", kind: "phone" },
        ],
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
    line: "seasonal campaigns, reels and newsletters for a local service business.",
    role: "marketing graphic designer · solo, remote",
    year: "2026",
    client: "a+ gutter & window cleaning, kamloops",
    tags: ["canva", "capcut", "mailchimp", "meta business suite"],
    thumb: img("thumbs/aplus.jpg"),
    cover: { src: img("aplus/freeze-1.jpg"), alt: "Beat the freeze carousel cover with icicles hanging from a gutter" },
    theme: { accent: "#f2c94c", variant: "feed" },
    sections: [
      {
        key: "results", label: "results", title: "marketing on a schedule.",
        lead: "bookings follow the weather: gutters before the freeze, windows in summer, lights before the holidays. every campaign goes out ahead of the season it sells.",
        stats: [["4,000+", "views on the top reel"], ["1,000", "views in 3 hours on one post, no paid boost"], ["1+", "new piece every two weeks"]],
      },
      {
        key: "campaigns", label: "campaigns", title: "one message, five beats.",
        lead: "every carousel follows the same order: the hook, the problem, the fix, the deadline, the ask.",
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
        key: "feed", label: "the feed", title: "one idea per piece.",
        lead: "mailchimp newsletters for seasonal offers, posters for the feed, covers and print.",
        bento: [
          [
            { src: img("aplus/poster-fire.jpg"), alt: "The fire is out, the dirt isn't. A house under wildfire smoke", cap: "the fire is out, the dirt isn't · the headline does all the work", ar: 1 },
            { src: img("aplus/poster-50-off.jpg"), alt: "Major discount, $50 off all new bookings in August, framed as a price tag", cap: "$50 off in august · the price tag is the frame", ar: 0.8 },
          ],
          [
            { src: img("aplus/poster-sipping-scrubbing.jpg"), alt: "You: sipping. Us: scrubbing. poster", cap: "you: sipping. us: scrubbing. · the joke sells it", ar: 0.8 },
            { src: img("aplus/newsletter-summer-glow-up.jpg"), alt: "Your home's summer glow-up newsletter", cap: "summer glow-up newsletter · one offer, one button", ar: 0.551 },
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
        key: "reels", label: "reels", title: "four reels, four styles.",
        lead: "concept, filming notes, editing and upload, all in capcut.",
        reels: [
          { src: "assets/video/aplus/reel-1.mp4", cap: "emotional storytelling · seasonal" },
          { src: "assets/video/aplus/reel-2.mp4", cap: "service showcase · promo" },
          { src: "assets/video/aplus/reel-3.mp4", cap: "service showcase · intro", big: true },
          { src: "assets/video/aplus/reel-4.mp4", cap: "punchier · trend-based" },
        ],
      },
    ],
  },

  {
    slug: "yearbook",
    kind: "design",
    title: "the asu yearbook",
    line: "two editions as editor-in-chief, designed like a scrapbook.",
    role: "yearbook editor-in-chief",
    year: "2023–25",
    tags: ["canva", "editorial design", "team lead"],
    thumb: img("thumbs/yearbook.jpg"),
    cover: { src: img("yearbook/cover.jpg"), alt: "ASU's 2024-2025 yearbook cover, a sticker collage" },
    theme: { accent: "#f2a93b", variant: "book" },
    sections: [
      {
        key: "concept", label: "the idea", title: "a year, kept like a scrapbook.", split: "below", full: ["scrapbook"],
        lead: "a yearbook is a pile of small moments, so i made the book look like one: taped-on portraits, cut-out letters and doodles in the margins.",
        scrapbook: [
          { src: img("yearbook/book-editors-note.jpg"), alt: "The printed yearbook open to the editor's note and table of contents" },
          { src: img("yearbook/cover.jpg"), alt: "The 2024-25 yearbook cover, a sticker collage" },
          { src: img("yearbook/book-superlatives-1.jpg"), alt: "The printed yearbook open to a page of senior superlatives" },
          { src: img("yearbook/book-homeroom.jpg"), alt: "The printed yearbook open to a homeroom page with taped-on portraits" },
          { src: img("yearbook/homecoming-1.jpg"), alt: "Homecoming dance collage spread" },
          { src: img("yearbook/book-superlatives-2.jpg"), alt: "The printed yearbook open to more superlatives, most likely to start a band" },
        ],
        body: [
          "the cover is a sticker collage. section openers run full-bleed, and event pages are collages of the day.",
        ],
        lists: [
          {
            title: "how the 139 pages came together",
            items: [
              "built a consistent visual kit in canva—ripped paper edges, masking tape, and hand-drawn doodles—so 24 student editors could design pages that felt cohesive",
              "used full-bleed photography for major division openers (middle school, high school, organizations) to pace the book between dense event spreads",
              "designed custom senior superlative and homeroom layouts around taped-on portraits rather than rigid portrait grids",
              "managed print specs, bleed margins, and final proofing across four student production teams",
            ],
          },
        ],
        widget: "book",
      },
      {
        key: "team", label: "the team", title: "editor-in-chief, twice.",
        body: ["i led the yearbook two years running, as part of the digital media program i co-founded. in year two i co-taught 24 students and split them into four production teams: editing, news video, podcast and yearbook."],
        stats: [["139", "pages in 2024–25"], ["2", "editions"], ["24", "students on the team"]],
      },
      {
        key: "first", label: "2023–24", title: "the first edition",
        wip: { title: "work in progress", body: "photos of the first edition are coming soon." },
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
    title: "umass design",
    short: "umass design",
    line: "event graphics for a student design club: a new theme every time, one identity throughout.",
    role: "social media coordinator",
    year: "2026",
    tags: ["figma", "canva", "mailchimp"],
    thumb: img("thumbs/umass-design.jpg"),
    cover: { src: img("umass/blind-logo-instagram.jpg"), alt: "Blind Logo event Instagram post" },
    theme: { accent: "#9b7fd4", variant: "formats" },
    sections: [
      {
        key: "approach", label: "approach", title: "push the theme, keep the club.",
        lead: "i like to take each event's theme as far as it'll go without letting go of the club's design identity.",
        body: ["as the club's social media coordinator, every event gets a graphic, and every graphic gets rebuilt for five places: instagram, discord, linkedin and two kinds of campus screen."],
        ratios: [
          { name: "instagram post", r: [4, 5], icon: "instagram" },
          { name: "discord event", r: [5, 2], icon: "discord" },
          { name: "linkedin event", r: [16, 9], icon: "linkedin" },
          { name: "campus screen", r: [16, 9], icon: "screen" },
          { name: "cics screen", r: [9, 16], icon: "screen" },
        ],
      },
      {
        key: "process", label: "process", title: "how a graphic gets made.",
        steps: [
          { title: "find the reference", text: "a format everyone already knows: a character-select screen, a receipt, a pie chart, a blindfolded bust." },
          { title: "keep what's fixed", text: "the club's purple, the umass design mark, and the same date, time and room block." },
          { title: "push everything else", text: "type, texture, layout and colour all bend toward the theme." },
          { title: "rebuild, don't crop", text: "each format is laid out again so the title and date stay readable at every size." },
        ],
      },
      {
        key: "style", label: "style", title: "my hand is in the spacing.",
        lead: "whatever the theme, you can tell it's mine: generous margins, one strong headline, and small type doing the quiet work.",
        widget: "formats",
      },
      {
        key: "series", label: "the work", title: "a new idea every event.",
        series: [
          {
            name: "industry panel", year: "nov 2026",
            line: "three product designers from ark labs, liberty mutual and pixeledge, announced like a video game character select. one character-file layout, reused for every panelist.",
            tags: ["event campaign", "templating", "pixel art"],
            accent: "#7ab8e8",
            widget: "select",
            data: {
              roster: [
                { src: img("umass/meet-the-panelists.jpg"), alt: "Meet the panelists, player select lineup", cap: "lineup" },
                { src: img("player-select/sahil.jpg"), alt: "Sahil Chaturvedi character file", cap: "1P" },
                { src: img("player-select/rowena.jpg"), alt: "Rowena Leung character file", cap: "2P" },
                { src: img("player-select/christiana.jpg"), alt: "Christiana Lee character file", cap: "3P" },
              ],
              poster: { src: img("player-select/panel.jpg"), alt: "Industry panel poster", cap: "the event poster" },
            },
          },
          {
            name: "$0.00", year: "fall 2026",
            line: "free tools for students, as itemized receipts that always total $0.00. one receipt layout, seven slides.",
            tags: ["info design", "reusable template", "copywriting"],
            accent: "#c9b8f0",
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
            line: "a light holiday post that still feels like it came from designers. one chart style across five slides, so the joke lands as a set.",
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
            line: "a design-to-code challenge that pairs designers with developers. one event, three posts: the event, how it works, who it's for.",
            tags: ["event series", "layout"],
            accent: "#b9a3e8",
            gallery: [
              { src: img("posters/lost-in-translation.jpg"), alt: "Lost in Translation event poster", cap: "the event" },
              { src: img("posters/design-to-code.jpg"), alt: "Design-to-code challenge poster", cap: "the challenge" },
              { src: img("posters/designers-meet-developers.jpg"), alt: "Designers, meet developers poster", cap: "who it's for" },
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
        key: "reel", label: "motion", title: "a reel for an event that doesn't exist.", split: true,
        lead: "for my umass design application, i made a short promo reel for a made-up event.",
        video: { src: "assets/video/umass/event-reel.mp4", cap: "event promo reel · made for my application" },
      },
      {
        key: "recaps", label: "recaps", title: "after the event.",
        lead: "day-of stories, then a recap carousel once it's over.",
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
