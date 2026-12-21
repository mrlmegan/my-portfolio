// every project lives here. the home page list and each opened case study are drawn from
// this list; tools/pages.mjs writes a small page per project (menkai.html, ...) for link previews.
//
// card fields:
//   slug, kind ("dev" | "design"),
//   hidden (left off the page), name (shown in the list and as the page title), tools,
//   screen (dev: the first screen in the home window), prints (design: three pieces on the home page),
//   title, line, role, year, timeline, client, tags, status, links, cover,
//   exhibit (design: its gallery, row by row; a list in a row is a click-through stack), scrapbook (the yearbook's collage)
//
// a dev project opens as a lean case study: its name, line, links and cover, then `slides`,
// written by hand, in order. a design project opens as a gallery instead: its name, line,
// cover and every picture from its slides, once each (its slides' words aren't shown).
// each slide is a picture (or a few) with its words beside it:
//   h        the heading
//   p        the main sentence or two
//   sub      a quieter paragraph under it
//   media    [{ src, alt, label }]   one picture, or two or three. .mp4 plays as a video;
//                                    give it a poster (a still .jpg) to show until it plays
//                                    label is a small caption under that picture
//   layout   "stack" | "row"        two or more pictures: one above the other, or side by side.
//                                    by default dev screens stack and everything else sits in a row
//   phone    true                   phone screens: drawn with a rounded edge
//   code     { file, text }         a short code excerpt where a picture would be
//   list     [...]                  a numbered list, kept short
//   stats    [[number, label]]
//   versions [{ name, design, logic, media, more }]   versions of the project, each with what
//                                    changed in its design and its logic, and its screens

const img = (path) => `assets/img/${path}`;

export const WORKS = [
  {
    slug: "little-desk",
    name: "The Little Desk",
    discipline: "Desktop app, 3D",
    tools: ["Electron", "React", "Three.js"],
    screen: img("little-desk/desk-day.png"),
    kind: "dev",
    title: "the little desk",
    short: "little desk",
    line: "A study planner disguised as a cozy pixel room. It plans your week around when you're free, then learns how long things really take you.",
    role: "Design and development",
    year: "2026",
    tags: ["Electron", "React", "Three.js", "TypeScript"],
    // the page says how long it really took
    timeline: "Built through November 2026, three versions in. Out in December.",
    thumb: img("thumbs/little-desk.jpg"),
    cover: { src: img("little-desk/desk-night.png"), alt: "The little desk at night: an old computer, a lamp, a radio and a calendar in front of a window onto city lights" },
    status: "Out now on itch.io. Free, for Windows.",
    theme: { accent: "#ffb35c", variant: "desk" },
    links: [{ label: "Download for Windows", href: "https://mrlmegan.itch.io/the-little-desk", fill: true }],
    slides: [
      {
        h: "Planners ask too much",
        p: "So The Little Desk asks for two things: what's due, and when you're free.",
        sub: "Every planner I tried wanted something from me: categories, priorities, a rating after every session. I'd set one up on Sunday and stop opening it by Wednesday. This one works out the rest, and gets better by watching, not by asking.",
        media: [{ src: img("little-desk/whats-next.png"), alt: "The computer's screen up close: reading, chapter 7 is next, with a start button and four more things coming up" }],
      },
      {
        h: "It took three tries to sit down",
        p: "Each version kept what worked and dropped what didn't. The look moved closer to a game, and the planning asked for less.",
        versions: [
          {
            name: "Version one",
            design: "A flat, painted 2D desk with no motion. You clicked each object with your normal cursor, and its pop-up covered the entire screen, with tabs across the top like any other app.",
            logic: "It was doing too much. You blocked out your committed times first, then scheduled around them and added your tasks on top. Asking for that much forced the UI to be cluttered, and it went against the whole idea of the app: don't ask too much of the person using it.",
            media: [
              { src: img("little-desk/v1-desk.png"), alt: "Version one: a flat painted desk at night with a computer, a lamp, a wall calendar and a sleeping cat" },
              { src: img("little-desk/v1-calendar.png"), alt: "Version one's calendar: a full-screen planner with tabs, a day, week and month switch and a back-to-desk link" },
            ],
          },
          {
            name: "In between",
            design: "I wanted a real 3D atmosphere, so the room went 3D, and the pop-ups got much simpler, which I liked. But the room looked off: it wasn't angled nicely, and the cat was too complicated to make and looked weird. The UI also didn't fit the room yet, so its design had to change.",
            logic: "Scaled way down, and focused on students. It only asks for assignment deadlines and exam dates, and instead of your entire schedule, just when you're free.",
            media: [
              { src: img("little-desk/mid-desk.png"), alt: "The in-between version: a 3D lamp-lit desk seen from the side, with a banker's lamp, a flip calendar and a cat" },
              { src: img("little-desk/mid-calendar.png"), alt: "The in-between version's calendar: a floating paper window over a blurred room, with a week grid, a today list and a sticky note" },
            ],
            more: [
              { src: img("little-desk/mid-computer.png"), alt: "The in-between version's computer window: what's now, today's plan and what's due soon" },
              { src: img("little-desk/mid-clock.png"), alt: "The in-between version's clock: a large pixel clock with a focus for 30 min button" },
              { src: img("little-desk/mid-task.png"), alt: "The in-between version's new task sheet: assignment or exam, a due day, and a rough guess of how long" },
              { src: img("little-desk/mid-free.png"), alt: "The in-between version's free time sheet: weekdays 6:30 to 10p and weekend afternoons" },
            ],
          },
          {
            name: "Version two",
            design: "I changed the system almost entirely. Everything is 3D, from a new perspective: you sit at the desk, and the screen isn't static anymore, so you move your cursor to look around. Leaning in to an object moves the camera and softens the room with a focus blur. Every pop-up follows the game's style now, like the week drawn on the calendar's own paper.",
            logic: "The same small set of questions, with new ways to use them: click a free time on the calendar to add something right there, and the radio plays music now, not only rain.",
            media: [
              { src: img("little-desk/desk-night.png"), alt: "The shipped version: sitting at the desk in first person at night" },
              { src: img("little-desk/planner.png"), alt: "The shipped version's calendar: the week drawn straight onto the calendar's paper" },
            ],
          },
        ],
      },
      {
        h: "It learns by watching, not asking",
        p: "The clock is the focus timer. Every session it times is a little data: a weighted median of your last eight, blended with your first guess.",
        sub: "Miss a session, and everything after it on the calendar shuffles to make room.",
        media: [{ src: img("little-desk/timer.png"), alt: "The desk clock up close, set to a 30 minute focus timer, with a paper tag to pick the task and length" }],
      },
      {
        h: "Day and night",
        p: "The same room in two lights: daylight through the window, then the lamp and the city after dark. Both come from one small palette, so at night the lamp is the warmest thing on screen.",
        // click the window to switch the room between night and day
        toggle: {
          a: { src: img("little-desk/desk-night.png"), alt: "The little desk at night: the lamp on, city lights through the window" },
          b: { src: img("little-desk/desk-day.png"), alt: "The little desk by day: sunlight through the window onto the desk" },
          spot: [27, 1, 42, 34],             // the window: left, top, width, height, in % of the picture
          say: ["Make it day", "Make it night"],
          hint: "Click the window",
        },
      },
      {
        h: "Real pixels, drawn in code",
        p: "No sprites and no image files in the room. Every surface is painted at runtime, then rendered small and scaled up.",
        list: [
          "The room renders at a quarter of the window's size, then scales up with nearest-neighbour filtering",
          "The screen, the clock's digits and the calendar page are painted on small canvases and redraw with your real plan",
          "The scheduler is plain TypeScript with no interface code in it, tested on its own with Vitest",
        ],
        media: [{ src: img("little-desk/demo.mp4"), poster: img("little-desk/demo.jpg"), alt: "The little desk in use" }],
      },
      {
        h: "Where it is now",
        p: "It's early: out on itch.io, free for Windows, and still in testing, with only a handful of people using it so far.",
        sub: "Next is speed. It looks like a game but doesn't yet run as smoothly as one, so the rendering is the first thing I'm reworking. After that, the changes come from what testers tell me.",
      },
    ],
  },

  {
    slug: "menkai",
    name: "Menkai",
    discipline: "Web, Front-end",
    tools: ["React", "Vite", "Figma"],
    screen: img("menkai/redesign-home.jpg"),
    // the point of the project: drag across to compare 2024 with 2026, at the top of the page
    compare: [
      { name: "Home page", before: { src: img("menkai/home.jpg"), alt: "The original 2024 Menkai home page" }, after: { src: img("menkai/redesign-home.jpg"), alt: "The redesigned home page with a yellow mining dump truck" } },
      { name: "Model page", before: { src: img("menkai/product.jpg"), alt: "The 2024 model page, a long spec table" }, after: { src: img("menkai/redesign-product.jpg"), alt: "The redesigned model page with four key numbers under the title" } },
    ],
    kind: "dev",
    title: "menkai website redesign",
    short: "menkai",
    line: "A truck dealer's first website, then my own concept redesign of it in React.",
    role: "Dev in 2024, design and front-end in 2026",
    year: "2024 · 2026",
    client: "ООО «Мэнкай», Novosibirsk",
    tags: ["React 19", "Vite", "CSS Modules", "sharp"],
    thumb: img("thumbs/menkai.jpg"),
    cover: { src: img("menkai/redesign-home.jpg"), alt: "Menkai redesign home page with a yellow mining dump truck" },
    status: "A concept: the 2024 site was live until 2026, and the redesign hasn't been deployed for the client.",
    links: [{ label: "Open the redesign", href: "https://mrlmegan.github.io/menkai-website-redesign/" }],
    theme: { accent: "#e5342b", variant: "browser" },
    // the case study, slide by slide. the first slide (cover and facts) comes from the fields above
    slides: [
      {
        h: "A dealer with no website",
        p: "Buyers are quarries and logistics firms. Prices are on request, so the site has one job: show the right truck, then get the buyer to sales.",
        sub: "In 2024 I hand-coded the company's first site in HTML, CSS and vanilla JavaScript. It was live until 2026. Then I went back and redesigned it, in Figma first, then React. The redesign is my own concept and hasn't been deployed for the client.",
      },
      {
        h: "One red, graphite and warm paper",
        p: "The 2024 site used a pure screen red on flat greys. The redesign keeps one red but deepens it, so white text on it passes WCAG AA (about 5.2 to 1), and sets it against graphite and a warm off-white instead of grey.",
        sub: "One typeface, Onest, carries both the Russian copy and the model names. Every colour, size and space comes from one token file.",
        brand: {
          colors: [
            ["Brand red", "#D71920"], ["Red, pressed", "#B5141A"], ["Graphite", "#23272B"],
            ["Ink", "#16181B"], ["Paper", "#F6F5F2"], ["Line", "#D9DCDF"],
          ],
          before: "#FB0100",
          font: "Onest",
          specimen: "Карьерные самосвалы",
          button: "Запросить цену",
        },
      },
      {
        h: "The numbers buyers compare, up top",
        p: "On the 2024 model page, the figures that matter were somewhere in a long table. The redesign puts weight, power, wheels and engine right under the title.",
        media: [{ src: img("menkai/redesign-product-specs.jpg"), alt: "The redesigned spec sheet: the main figures open, the other groups folded, with the dimension drawing beside them" }],
      },
      {
        h: "Built for a phone first",
        p: "The 2024 spec table ran off the screen with the drawing on top of it. The redesign was laid out for the phone first, then widened.",
        phone: true,
        media: [
          { src: img("menkai/original-product-mobile.jpg"), alt: "The 2024 model page on a phone, with the spec table running off the screen under the drawing", label: "2024", note: "The title fills the screen, and the specs start under a drawing that covers them." },
          { src: img("menkai/redesign-product-mobile.jpg"), alt: "The redesigned model page on a phone with stacked specs", label: "2026", note: "Photos first, then the four numbers buyers compare, then one button." },
        ],
        list: [
          "Each spec group is a native <code>&lt;details&gt;</code>, so long tables fold without any JavaScript",
          "Spec rows are a two-column grid that drops to one column under 600px",
          "Every button is at least 44px tall, and phone numbers are tap-to-call",
          "Photos run through a <code>sharp</code> script: 140 MB as shot, 3.7 MB on the site",
        ],
      },
      {
        h: "Data, not pages",
        p: "Each model page used to be its own hand-copied HTML file of 250–400 lines. Now all eight models share one template and one JSON file.",
        sub: "The headline numbers are stored as labels and looked up in the full spec sheet, so they can never disagree with the table.",
        stats: [["8 →︎ 1", "hand-copied model pages, now one template and one JSON file"], ["250–400", "lines in each page it replaced"]],
      },
      {
        h: "The print catalog",
        p: "The same trucks, on paper: a commercial offer up front, then a page for each model with its photo and spec table, in the brand's red.",
        media: [
          { src: img("menkai/catalog-1.jpg"), alt: "Catalog cover: Shacman Tongli mining dump trucks" },
          { src: img("menkai/catalog-3.jpg"), alt: "Catalog page: Shacman Tongli 110 dump truck with its spec table" },
          { src: img("menkai/catalog-4.jpg"), alt: "Catalog page: Menkai four-axle container semi-trailer with dimensions and weights" },
        ],
        layout: "row",
      },
      {
        h: "Looking back at my own code",
        p: "Opening the 2024 site two years later, the problems were easy to see: eight copied pages, photos at full size, a spec table that broke on a phone. The redesign answers each one.",
        sub: "It's still a concept. Before it shipped, I'd want to watch a few buyers find a truck and ask for a price on their phones, and see where they stop.",
      },
    ],
  },

  {
    slug: "aplus",
    name: "A+ Gutter & Window",
    discipline: "Campaigns, Motion",
    tools: ["Canva", "CapCut", "Mailchimp"],
    prints: [img("aplus/poster-fire.jpg"), img("aplus/poster-50-off.jpg"), img("aplus/poster-sipping-scrubbing.jpg")],
    kind: "design",
    title: "a+ gutter & window cleaning",
    short: "a+",
    line: "Seasonal campaigns, reels and newsletters for a local service business.",
    role: "Marketing graphic designer · solo, remote",
    year: "2026",
    client: "A+ Gutter & Window Cleaning, Kamloops",
    tags: ["Canva", "CapCut", "Mailchimp", "Meta Business Suite"],
    thumb: img("thumbs/aplus.jpg"),
    cover: { src: img("aplus/freeze-1.jpg"), alt: "Beat the freeze carousel cover with icicles hanging from a gutter" },
    theme: { accent: "#f2c94c", variant: "feed" },
    // the gallery, row by row. a list inside a row is a carousel: a stack you click through
    exhibit: [
      { note: "One message, five beats", items: [[img("aplus/freeze-1.jpg"), img("aplus/freeze-2.jpg"), img("aplus/freeze-4.jpg"), img("aplus/freeze-5.jpg")]] },
      { note: "Ads that sell the weekend", items: [[img("aplus/ads/natural-light.jpg"), img("aplus/ads/skip-the-ladder.jpg"), img("aplus/ads/review.jpg"), img("aplus/ads/deserves-an-a.jpg"), img("aplus/ads/streak-free.jpg")]] },
      { note: "One idea per piece", items: [img("aplus/poster-fire.jpg"), img("aplus/poster-50-off.jpg"), img("aplus/poster-sipping-scrubbing.jpg")] },
      { note: "Explain first, sell last", items: [img("aplus/gutter-signs.jpg")] },
      { note: "One offer, one button", items: [[img("aplus/newsletter-summer-glow-up.jpg"), img("aplus/newsletter-fall-refresh.jpg"), img("aplus/newsletter-why-book.jpg")]] },
      { note: "Reels, start to finish", items: [{ src: "assets/video/aplus/christmas-reel.mp4", poster: "assets/video/aplus/christmas-reel.jpg", alt: "A Christmas reel for A+" }, { src: "assets/video/aplus/reel-3.mp4", poster: "assets/video/aplus/reel-3.jpg", alt: "A reel for A+" }] },
    ],
    slides: [
      {
        h: "One message, five beats",
        p: "Bookings follow the weather: gutters before the freeze, windows in summer, lights before the holidays. Every campaign goes out ahead of the season it sells.",
        sub: "Every carousel runs in the same order: the hook, the problem, the fix, the deadline, the ask.",
        media: [
          { src: img("aplus/freeze-2.jpg"), alt: "What freezing does to a full gutter: ice dams, sagging gutters, icy walkways", label: "The problem" },
          { src: img("aplus/freeze-4.jpg"), alt: "Book before we hit 0°C, with a thermometer graphic", label: "The deadline" },
          { src: img("aplus/freeze-5.jpg"), alt: "Book before it freezes. Call to book", label: "The ask" },
        ],
      },
      {
        h: "One idea per piece",
        p: "Posters for the feed, where one headline, one number or one joke does all the work.",
        media: [
          { src: img("aplus/poster-fire.jpg"), alt: "The fire is out, the dirt isn't. A house under wildfire smoke" },
          { src: img("aplus/poster-50-off.jpg"), alt: "Major discount, $50 off all new bookings in August, framed as a price tag" },
          { src: img("aplus/poster-sipping-scrubbing.jpg"), alt: "You: sipping. Us: scrubbing. poster" },
        ],
      },
      {
        h: "Ads that sell the weekend",
        p: "A paid ad set in one system: navy, one yellow button, and the phone number on every ad. Each one sells a single reason to book: the light, the time, the trust, the price, the team.",
        media: [
          { src: img("aplus/ads/natural-light.jpg"), alt: "Let more natural light into your home, over a snowy Kamloops lake" },
          { src: img("aplus/ads/skip-the-ladder.jpg"), alt: "Skip the ladder, keep your weekend: doing it yourself against the A+ standard" },
          { src: img("aplus/ads/review.jpg"), alt: "A five-star homeowner review over a valley at sunset" },
          { src: img("aplus/ads/deserves-an-a.jpg"), alt: "Your home deserves an A+, from $179, with three services listed" },
          { src: img("aplus/ads/streak-free.jpg"), alt: "Streak-free windows, zero hassle, with a photo of the team" },
        ],
      },
      {
        h: "Explain first, sell last",
        p: "An illustrated infographic on the four signs a gutter needs cleaning. The ask waits until the last line.",
        media: [{ src: img("aplus/gutter-signs.jpg"), alt: "Is your gutter trying to tell you something? Four signs it's time for a cleaning, over an illustrated gutter full of leaves and icicles" }],
      },
      {
        h: "One offer, one button",
        p: "Mailchimp newsletters for seasonal offers, each built around a single thing to click.",
        media: [
          { src: img("aplus/newsletter-summer-glow-up.jpg"), alt: "Your home's summer glow-up newsletter" },
          { src: img("aplus/newsletter-fall-refresh.jpg"), alt: "Give your home a fall refresh newsletter" },
          { src: img("aplus/newsletter-why-book.jpg"), alt: "Why homeowners book with us newsletter" },
        ],
      },
      {
        h: "Reels, start to finish",
        p: "Concept, filming notes, editing and upload, all in CapCut.",
        stats: [["4,000+", "Views on the top reel"], ["1,000", "Views in 3 hours on one post, no paid boost"]],
        media: [
          { src: "assets/video/aplus/christmas-reel.mp4", poster: "assets/video/aplus/christmas-reel.jpg", alt: "A Christmas reel for A+ Gutter & Window Cleaning" },
          { src: "assets/video/aplus/reel-3.mp4", poster: "assets/video/aplus/reel-3.jpg", alt: "A reel for A+ Gutter & Window Cleaning" },
        ],
      },
    ],
  },

  {
    slug: "yearbook",
    name: "ASU Yearbook",
    discipline: "Editorial, Print",
    tools: ["Canva", "Editorial layout"],
    prints: [img("yearbook/cover.jpg"), img("yearbook/high-school-1.jpg"), img("yearbook/homecoming-1.jpg")],
    kind: "design",
    title: "the asu yearbook",
    line: "Two editions as editor-in-chief, designed like a scrapbook.",
    role: "Yearbook editor-in-chief",
    year: "2023–25",
    tags: ["Canva", "Editorial design", "Team lead"],
    thumb: img("thumbs/yearbook.jpg"),
    cover: { src: img("yearbook/cover.jpg"), alt: "ASU's 2024-2025 yearbook cover, a sticker collage" },
    theme: { accent: "#f2a93b", variant: "book" },
    scrapbook: true,
    slides: [
      {
        h: "A year, kept like a scrapbook",
        p: "A yearbook is a pile of small moments, so I made the book look like one: taped-on portraits, cut-out letters and doodles in the margins.",
        sub: "A shared Canva kit of ripped paper, masking tape and hand-drawn doodles kept 24 student editors' pages looking like one book.",
        media: [
          { src: img("yearbook/book-editors-note.jpg"), alt: "The printed yearbook open to the editor's note and table of contents" },
          { src: img("yearbook/book-homeroom.jpg"), alt: "The printed yearbook open to a homeroom page with taped-on portraits" },
        ],
        layout: "stack",
      },
      {
        h: "Openers that let the book breathe",
        p: "Full-bleed photos open each division (middle school, high school, organizations) to pace the book between the dense event spreads.",
        media: [
          { src: img("yearbook/high-school-1.jpg"), alt: "High school section opener, left page", label: "Page 33" },
          { src: img("yearbook/high-school-2.jpg"), alt: "High school section opener, right page", label: "Page 34" },
        ],
      },
      {
        h: "Then the busy pages",
        p: "Event spreads are collages, cut out and taped down, built from the same kit as everything else.",
        media: [
          { src: img("yearbook/homecoming-1.jpg"), alt: "Homecoming dance collage spread", label: "Page 105" },
          { src: img("yearbook/homecoming-2.jpg"), alt: "Pep rally collage spread", label: "Page 106" },
        ],
      },
      {
        h: "Editor-in-chief, twice",
        p: "I led the yearbook two years running, as part of the digital media program I co-founded.",
        sub: "In year two I co-taught 24 students and split them into four production teams: editing, news video, podcast and yearbook. I managed print specs, bleed and final proofing across all four.",
        stats: [["139", "Pages in 2024–25"], ["2", "Editions"], ["24", "Students on the team"]],
        media: [{ src: img("yearbook/book-superlatives-1.jpg"), alt: "The printed yearbook open to a page of senior superlatives" }],
      },
    ],
  },

  {
    slug: "umass-design",
    name: "UMass Design",
    discipline: "Event identity",
    tools: ["Figma", "Canva", "Mailchimp"],
    prints: [img("umass/blind-logo-instagram.jpg"), img("umass/horror-show-instagram.jpg"), img("umass/meet-the-panelists.jpg")],
    kind: "design",
    title: "umass design",
    short: "umass design",
    line: "Event graphics for a student design club: a new theme every time, one identity throughout.",
    role: "Social media coordinator",
    year: "2026",
    tags: ["Figma", "Canva", "Mailchimp"],
    thumb: img("thumbs/umass-design.jpg"),
    cover: { src: img("umass/blind-logo-instagram.jpg"), alt: "Blind Logo event Instagram post" },
    theme: { accent: "#9b7fd4", variant: "formats" },
    exhibit: [
      { note: "Meet the board", items: [
        [img("umass/board/executive.jpg"), img("umass/board/prez.jpg"), img("umass/board/vice-prez.jpg")],
        [img("umass/board/marketing.jpg"), img("umass/board/media-chair.jpg"), img("umass/board/socials.jpg")],
        [img("umass/board/planning.jpg"), img("umass/board/events-1.jpg"), img("umass/board/events-2.jpg")],
      ] },
      { note: "Push the theme, keep the club", items: [[img("umass/meet-the-panelists.jpg"), img("player-select/sahil.jpg")], img("player-select/panel.jpg"), img("umass/blind-logo-instagram.jpg")] },
      { note: "$0.00", items: [[img("zero-dollars/cover.jpg"), img("zero-dollars/figma.jpg"), img("zero-dollars/github.jpg")]] },
      { note: "Thanksgiving, in pie charts", items: [[img("thanksgiving/cover.jpg"), img("thanksgiving/dinner.jpg"), img("thanksgiving/leftovers.jpg")]] },
      { note: "Rebuild, don't crop", items: [img("umass/horror-show-instagram.jpg")] },
      { note: "A reel for an event that doesn't exist", items: [{ src: "assets/video/umass/event-reel.mp4", poster: "assets/video/umass/event-reel.jpg", alt: "Event promo reel" }] },
    ],
    slides: [
      {
        h: "Push the theme, keep the club",
        p: "I take each event's theme as far as it'll go without letting go of the club. The purple, the UMass Design mark and the date, time and room block stay fixed. Everything else bends.",
        sub: "An industry panel with three product designers from Ark Labs, Liberty Mutual and PixelEdge, announced like a video game character select.",
        media: [
          { src: img("umass/meet-the-panelists.jpg"), alt: "Meet the panelists, player select lineup" },
          { src: img("player-select/sahil.jpg"), alt: "Sahil Chaturvedi character file" },
          { src: img("player-select/panel.jpg"), alt: "Industry panel poster" },
        ],
      },
      {
        h: "Meet the board",
        p: "A notebook cover for each team, then a card for each member, decorated with stickers in that person's favourite styles: y2k chrome, gothic windows, 90s grunge, pixel art, synthwave.",
        sub: "The layout, the polaroid and the info block stay fixed, so nine very different cards still read as one set.",
        media: [
          { src: img("umass/board/executive.jpg"), alt: "Executive notebook cover: meet your prez and vice prez" },
          { src: img("umass/board/prez.jpg"), alt: "Meet the prez card with chrome stickers" },
          { src: img("umass/board/vice-prez.jpg"), alt: "Meet the vice prez card with gothic window and temple stickers" },
          { src: img("umass/board/marketing.jpg"), alt: "Marketing notebook cover: meet your media team" },
          { src: img("umass/board/media-chair.jpg"), alt: "Meet the media chair card with 90s grunge stickers" },
          { src: img("umass/board/socials.jpg"), alt: "Meet the social media coordinator card with pixel art stickers" },
          { src: img("umass/board/planning.jpg"), alt: "Planning notebook cover: meet your event planners" },
          { src: img("umass/board/events-1.jpg"), alt: "Meet the event coordinator card with synthwave stickers" },
          { src: img("umass/board/events-2.jpg"), alt: "Meet the event coordinator card with y2k stickers" },
        ],
      },
      {
        h: "$0.00",
        p: "Free tools for students, as itemized receipts that always total $0.00. One receipt layout, seven slides.",
        media: [
          { src: img("zero-dollars/cover.jpg"), alt: "$0.00: design tools every UMass student can claim, with a receipt totalling $0.00" },
          { src: img("zero-dollars/figma.jpg"), alt: "Figma for Education receipt, total $0.00" },
          { src: img("zero-dollars/github.jpg"), alt: "GitHub Student Developer Pack receipt, total $0.00" },
        ],
      },
      {
        h: "Thanksgiving, in pie charts",
        p: "A light holiday post that still feels like it came from designers. One chart style across five slides, so the joke lands as a set.",
        media: [
          { src: img("thanksgiving/cover.jpg"), alt: "A designer's Thanksgiving in pie charts" },
          { src: img("thanksgiving/dinner.jpg"), alt: "Thanksgiving dinner conversation pie chart" },
          { src: img("thanksgiving/leftovers.jpg"), alt: "The leftovers pie chart" },
        ],
      },
      {
        h: "Rebuild, don't crop",
        p: "Every graphic goes to five places: Instagram, Discord, LinkedIn and two kinds of campus screen.",
        sub: "Each format is laid out again, so the title and date stay readable at every size.",
        stats: [["5", "Formats per graphic"], ["3", "Events promoted this semester"]],
        media: [
          { src: img("umass/horror-show-instagram.jpg"), alt: "Horror Show Instagram post", label: "Instagram" },
        ],
      },
      {
        h: "A reel for an event that doesn't exist",
        p: "For my UMass Design application, I made a short promo reel for a made-up event.",
        media: [{ src: "assets/video/umass/event-reel.mp4", poster: "assets/video/umass/event-reel.jpg", alt: "Event promo reel" }],
      },
    ],
  },
];

// what the home page shows, in order
export const VISIBLE = WORKS.filter((w) => !w.hidden);
