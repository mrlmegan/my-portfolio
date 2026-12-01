# megan.ulambayar

My portfolio. I design it, then I build it.

Designed in Figma, built by hand in plain HTML, CSS and JavaScript modules. No frameworks, no build step, so it runs straight from GitHub Pages.

## Pages

| page | what's on it |
| --- | --- |
| `index.html` | hero, about, selected works, side quests, contact |
| `dev.html` | websites and code |
| `design.html` | posters, campaigns, the yearbook |
| `work.html?p=<slug>` | a short case study for each project |

## How it's put together

```
css/style.css     one stylesheet, sections in page order
js/main.js        entry point, loads what each page needs
js/grid.js        canvas grid background + snapping coordinate cursor
js/nav.js         nav that hides on scroll down, returns on scroll up
js/footer.js      contact footer
js/data.js        every project: copy, images, stats
js/home.js        selected works + side quests on the home page
js/works.js       dev and design listing pages
js/case.js        case study template + one small interaction per project
js/reveal.js      fade-in on scroll
js/lightbox.js    click an image to see it full size
js/site.js        links and contact info
assets/           images and video, resized for the web
```

To add a project, add an entry to `WORKS` in `js/data.js` and drop its images in `assets/img/<slug>/`. Its card and case page are generated from that entry.

## Run it locally

ES modules need a server (opening the file directly won't work):

```
python -m http.server 8000
```

then open http://localhost:8000. In IntelliJ, right-click `index.html` → Open in Browser also works.

## Contact

meganulambayar@gmail.com · [linkedin](https://www.linkedin.com/in/megan-ulambayar/)
