# jnot.net

Portfolio site for Joel Nottle, web designer and developer. Built with [Astro](https://astro.build) and TypeScript, published as a static site on GitHub Pages.

## Run it

```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # static site in dist/
npm run check        # type check
```

Node 22.23+ (the scripts in `scripts/` are TypeScript run directly by Node).

## Where things live

```
src/
  data/site.ts              all copy: hero, services, process, maintenance, skills, about, sectors, contact
  content/projects/<id>/    one folder per project (only work with screenshots)
    index.md                name, org, blurb, what I built, stack, url (schema in src/content.config.ts)
    desktop.webp            screenshot, picked up automatically
    mobile.webp             screenshot, picked up automatically
  sections/                 the home page, one file per section
  components/               Header, Logo (draws itself in), Label (section labels), Shot (screenshot frames), Icon
  scripts/main.ts           draw-in on scroll, process line, dialogs, accordion, skill tabs, sectors toggle, copy email
  pages/                    index, 404
  styles/global.css         brand tokens and all styles
public/                     favicons, manifest, share image, fonts, logo SVGs, CNAME, robots.txt
brand/                      brand guide, tokens, every logo version, favicon sources (not published)
scripts/                    screenshot, viewport and launch-check tools
```

## Adding or changing a project

1. Add `src/content/projects/<id>/index.md` with `order`, `cat` (`client` or `own`), `name`, `org`, `blurb`, `built`, `stack` and `url`. Only use a client's name with their OK.
2. Capture screenshots:
   ```sh
   npm run shoot -- <id>
   ```
   This saves `desktop.webp` (1440×900 @2x) and `mobile.webp` (390×844 @2x) beside the project file. Check them: cookie banners and pop-ups get captured too. Astro resizes them to responsive WebP at build time.

## Contact

No form: contact is direct email and LinkedIn. "Start a project" and "Send a brief" open an email to admin@jnot.net with a short brief template filled in (`contact.brief` in `src/data/site.ts`). "Get in touch" in the header scrolls to the Contact section, so it still works for people with no email app set up.

## Before launch

```sh
npm run build
npm run launch-check            # lists every placeholder still on the site
npm run launch-check -- --links # also checks every external link
npm run viewports               # full-page captures at 375 / 768 / 1440 in .shots/
```

The deploy workflow runs the same check and shows the list in each run's summary, but it never blocks a deploy.

## Deploying

Work straight on `main`. Every push runs `.github/workflows/deploy.yml`, which type-checks, builds and publishes `dist/` to jnot.net within a couple of minutes. Only a type error or a failed build stops it. To redeploy without a change, run "Deploy to GitHub Pages" from the Actions tab.

Pages is set to deploy from GitHub Actions (Settings → Pages → Source).
