# The Pathogen and The Code

An epidemiology blog authored in MyST Markdown and built as a static site with
the MyST CLI and `book-theme`.

## Project structure

- `index.md` is the landing page and featured-article gallery.
- `about/` and `people/` contain project and contributor information.
- `research/` contains the research overview and five topic pages.
- `publications/` is the scholarly publication section.
- `articles/` contains the article listing and dated, long-form epidemiology
  posts. Each post has its own MyST project config and uses `article-theme`.
- `articles/article Template/` contains a copy-ready article starter with
  example MyST blocks, code, equations, and figures.
- `share-your-science/` contains the submission guide and episode index.
- `codes/` and `contact/` provide software and contact sections.
- `myst.yml` configures navigation, theme, and site metadata.
- `custom.css` contains small theme and page-specific styling adjustments.

## Local development

Requires Node.js 22 or newer.

```bash
npm ci
npm start
```

## Build

```bash
npm run build
```

The generated site is written to `_build/html/`. The build combines the main
`book-theme` site with separately built article-theme pages at
`/articles/<article>/`. Each article pins a compatible article-theme template
revision. Copy `articles/article Template/` to a new dated, kebab-case folder
under `articles/`, then replace the metadata and example content. The build
script skips the template folder and builds article folders with a `myst.yml`.
Edit `myst.yml`, `index.md`, and `articles/index.md` to add the new article to
the site navigation and listings.

`npm start` runs the live MyST development server. To preview the combined
static output from the build, run:

```bash
python3 -m http.server 3000 --directory _build/html
```

Article author names and ORCID values are visual placeholders; replace them
with verified contributor details before publishing.

Article text and figures are marked CC BY-SA 4.0, and code examples are marked
MIT. The root `LICENSE` covers the repository's software.
