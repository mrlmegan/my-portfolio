# megan.ulambayar

## Pages

| page | what's on it |
| --- | --- |
| `index.html` | hero, the newest release, three featured case studies, about (collage, skills, experience), contact |
| `dev.html` | websites and code |
| `design.html` | campaigns, event graphics and the yearbook, one row each |
| `<slug>.html` | a case study for each project, written from `work.html` by `node tools/build.mjs` |
| `404.html` | not-found page |

## How it's put together

```
css/style.css     one stylesheet, sections in page order
css/desk.css      styles for the little desk's page, loaded only there
js/main.js        entry point, loads what each page needs
js/grid.js        canvas grid background + snapping coordinate cursor
js/nav.js         nav that hides on scroll down, returns on scroll up
js/footer.js      contact footer
js/data.js        every project: copy, images, stats, case study sections
js/home.js        featured cards, the about collage, sprite and tool logos
js/sprite.js      the 1P pixel character
js/icons.js       tool logos as outlines (simple icons)
js/works.js       dev and design listing pages
js/case.js        case study template, its blocks and the interactive pieces
js/desk.js        the little desk's own case page: a lamp to switch on, a desk to explore
js/reveal.js      fade-in on scroll
js/lightbox.js    click an image to see it full size
js/site.js        links and contact info
assets/           images and video, resized for the web
assets/img/og.jpg link preview image (1200×630)
assets/img/thumbs card images for the featured projects
assets/docs/      the re:think essay
```

## Building

The pages are drawn by JavaScript, so a build step copies what each one draws into its HTML. Search engines, link previews and AI tools that don't run scripts still read the full text. Run it after changing `data.js` or any page:

```
node tools/build.mjs
```

- `tools/pages.mjs` writes `<slug>.html` from `work.html`, plus `sitemap.xml` and `llms.txt` (a plain-text guide to the site for AI tools)
- `tools/prerender.mjs` opens each page in headless Edge and saves the drawn content between `<!--pre-->` markers. The scripts redraw the same thing on load.

## Contact

meganulambayar@gmail.com · [linkedin](https://www.linkedin.com/in/megan-ulambayar/)
