# megan.ulambayar

My portfolio. I design it, then I build it.

Designed in Figma, built by hand in plain HTML, CSS and JavaScript modules. No frameworks, no build step, so it runs straight from GitHub Pages.

## Pages

| page | what's on it |
| --- | --- |
| `index.html` | hero, three featured case studies, about (collage, skills, experience), contact |
| `dev.html` | websites and code |
| `design.html` | campaigns, event graphics and the yearbook, one row each |
| `work.html?p=<slug>` | a case study for each project, numbered from 01 / introduction. each section is a statement, then the detail, then the work |
| `404.html` | not-found page; works at any depth on GitHub Pages |

## How it's put together

```
css/style.css     one stylesheet, sections in page order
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
js/reveal.js      fade-in on scroll
js/lightbox.js    click an image to see it full size
js/site.js        links and contact info
assets/           images and video, resized for the web
assets/img/og.jpg link preview image (1200×630)
assets/img/thumbs card images for the featured projects
assets/docs/      the re:think essay
```

Every page respects `prefers-reduced-motion`, keeps text above 4.5:1 contrast, and works with a keyboard.

## Contact

meganulambayar@gmail.com · [linkedin](https://www.linkedin.com/in/megan-ulambayar/)
