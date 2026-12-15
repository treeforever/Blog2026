# Blog2026

A simple static personal blog — plain HTML, CSS and JavaScript, no build step.

## Sections

- **About** – self introduction (`index.html#about`)
- **Work** – filterable gallery of projects (`index.html#work`)
- **Blog** – list of posts, each in `posts/*.html`
- **Subscribe** – email signup form (`index.html#subscribe`)

## Run locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser.

## Structure

```
index.html          Home page with all sections
posts/              One HTML file per blog post
css/style.css       All styles (light + dark mode)
js/main.js          Mobile nav, gallery filters, subscribe form
```

## Storybook and visual testing

Every section and page has a story in `stories/`. The stories read the markup
straight from `index.html` and `posts/*.html` (with the real `css/style.css`),
so they can't drift from the site.

```sh
npm install
npm run storybook        # http://localhost:6006
```

[Happo](https://happo.io) screenshots every story in CI (`.github/workflows/happo.yml`)
at desktop and phone widths, and runs an accessibility check. On each pull
request it compares them with `main`, so visual changes show up for review.
Configuration is in `happo.config.ts`. Happo needs Node 22.18+ (CI uses 24).

When you add a post, add a story for it in `stories/Posts.stories.ts`.

## Adding a post

1. Copy an existing file in `posts/` and edit the title, date and content.
2. Add a card for it in the `#blog` section of `index.html`.
3. Update the "Newer / Older" links at the bottom of neighboring posts.

## Email subscribe

The form currently validates the email and stores it in the browser's
`localStorage` (demo only). To collect real subscribers, hook it up to a
newsletter service (Buttondown, ConvertKit, Mailchimp, …) — see the comment
in `js/main.js`.
