## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## This project

- Portfolio for jnot.net, built to win new web design and development work. See README.md for structure and commands.
- One page. Copy lives in `src/data/site.ts`; projects (only work with screenshots) in `src/content/projects/<id>/index.md`. No case study pages.
- Joel commits and pushes. Never commit or push unless asked to in that message. Every push to `main` deploys to jnot.net immediately.
- Commit messages describe the change only: no trailers or footers.
- Anything unfinished renders with a `data-todo` attribute; `npm run launch-check` lists them (report only, it doesn't block deploys).

### Brand
- Match `brand/` (read `brand/brand-guide.md`): colours from `brand/tokens.css`, self-hosted Outfit (in `public/fonts`), logo files exactly as supplied.
- The logo's top-left "j" curve is always the same colour as "not". Never recolour logo parts. `jnot-logo.svg` on light, `jnot-logo-reversed.svg` on dark.
- The bracket curve is the one decorative device. No drop shadows; no gradients beyond the existing motion effects.
- Strip any embedded C2PA/content-credential metadata from new assets before adding them.

### Build
- Keep it static and light: no frameworks on the page, no third-party scripts or CDNs (fonts included) beyond the existing GA4, unless Joel asks.
- Every animation sits behind `prefers-reduced-motion`.
- WCAG 2.1 AA: real buttons and links, labelled controls, 4.5:1 text contrast, visible focus, 44px touch targets. Content stays readable with JavaScript off.
- Never create accounts, API keys or paid services (e.g. the contact form service). Ask Joel first.

### Copy
- Australian English. Plain, direct, first person ("I"). No buzzwords, exclamation marks, emoji or em dashes.
- No phone numbers or WhatsApp links. Contact is email (admin@jnot.net) and LinkedIn only.
- No resume on the site. Don't add the digital wallet membership card project.
- Never add a client `name` to a project without confirmation that the client agreed. The repo is public.
- Never write the agency's name anywhere in this repo (code, comments, copy, commit messages). Refer to it as "an Adelaide marketing studio".
