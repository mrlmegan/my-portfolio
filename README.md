# megan ulambayar ᠮᠠᠷᠠᠯ

My portfolio: a few things I've thought about a little too much.

**[mrlmegan.github.io/my-portfolio](https://mrlmegan.github.io/my-portfolio/)**

Inside:

- **The Little Desk**, a planner that lives in a pixel room
- **Menkai**, a truck dealer's website I built in 2024 and redesigned in 2026
- design work for **A+ Gutter & Window**, the **ASU Yearbook** and **UMass Design**

## How it's made

Plain HTML, CSS and JavaScript, with no framework and nothing to install. Every project lives in `js/data.js`, and the pages are drawn from it.

```
css/style.css   the one stylesheet
js/data.js      every project: words, pictures, numbers
js/home.js      the first screen, the folders, the pop-ups
js/case.js      the case study pages
js/nav.js       the side column and the folded bar
```

After changing `data.js` or a page, run:

```
node tools/build.mjs
```

This writes each project's page and saves the drawn text into the HTML, so search engines and link previews can read it without running the scripts.

## Say hi

meganulambayar@gmail.com · [linkedin](https://www.linkedin.com/in/megan-ulambayar/)
