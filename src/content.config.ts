import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One folder per project:  src/content/projects/<id>/index.md
 * Screenshots sit beside it and are picked up automatically (see src/lib/projects.ts):
 *   desktop.webp  1440×900 viewport, captured at 2x
 *   mobile.webp   390×844 viewport, captured at 2x
 * `npm run shoot -- <id>` captures both from the project's `url`.
 *
 * Only work with screenshots belongs here. Agency clients are never named,
 * and nothing in this public repo names the agency.
 */
const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: z.object({
    /** Position on the page (lowest first). */
    order: z.number(),
    /** `client` = client work, `own` = my own ventures. */
    cat: z.enum(['client', 'own']),
    /** Project name. Only use a client's name with their OK. */
    name: z.string(),
    /** Who it was for, in a few words: shown above the title. */
    org: z.string(),
    /** One or two sentences for the card and the top of the dialog. */
    blurb: z.string(),
    /** What I built: shown in the project dialog. */
    built: z.array(z.string()).min(2).max(7),
    /** Stack tags. */
    stack: z.array(z.string()),
    /** Live site. */
    url: z.url().optional(),
    /** Still being built. */
    wip: z.boolean().default(false),
  }),
});

export const collections = { projects };
