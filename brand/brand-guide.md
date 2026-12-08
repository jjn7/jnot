# jnot.net - brand guide

jnot.net is the personal brand of Joel Nottle, a web developer. The brand is calm, practical and well made: two deep greens, a drawn monoline logo and plenty of room. It should feel like a trusted tradesperson's work. Every line has a reason and nothing is decoration for its own sake.

## The logo

The logo is a drawn wordmark, not typed text. "not" sits large in the centre, "dotnet" sits small underneath, and two bracket lines frame the whole thing. The top-left line is the tail of the "j", so it shares the dark green of "not" and the mark reads as "jnot". The bottom-right line and "dot" are teal. Every stroke is one even weight with rounded, 90° corners. That bracket line is the brand's signature shape.

| Version | File | Use it on |
| --- | --- | --- |
| Primary | `jnot-logo.svg` / `.png` | Light backgrounds: `surface`, `surface-raised`, white, `tint` |
| Reversed | `jnot-logo-reversed.svg` / `.png` | Dark backgrounds: `brand-ink`, `deep`, photos with a dark area |
| Mono dark | `jnot-logo-mono-dark.svg` / `.png` | One-colour jobs on light grounds: stamps, embossing, fax/print |
| Mono white | `jnot-logo-mono-white.svg` / `.png` | One-colour jobs on dark or teal grounds |

PNGs are 1440px wide with transparent backgrounds. Use the SVG wherever possible.

**Clear space.** Keep empty space around the logo equal to the height of the small "dotnet" line on every side. At 720px wide, that is about `space-6` (24px).

**Minimum size.** 120px wide on screen and 30mm in print. Below that, "dotnet" becomes hard to read.

**Don't:**
- recolour the logo outside the four versions above
- stretch, skew, rotate or add effects (shadows, gradients, outlines)
- put the primary logo on a dark background or the reversed one on a light background
- retype "jnot" in a font to stand in for the logo
- crop the bracket lines. They are part of the mark.

## Colour

The brand has two core colours, both taken straight from the logo.

| Name | Hex | RGB | Role |
| --- | --- | --- | --- |
| `brand-ink` | #0A2422 | 10, 36, 34 | Darkest green: the "j" curve, "not", "net", text, dark backgrounds |
| `brand-teal` | #2C6B67 | 44, 107, 103 | Teal: bottom-right bracket line, "dot", links and buttons on light |
| `brand-teal-light` | #5FA39C | 95, 163, 156 | Teal for dark backgrounds and the reversed logo |
| `brand-light` | #F4F7F6 | 244, 247, 246 | Off-white: the reversed logo's "j", "not" and "net", text on dark |

On a page, use the semantic tokens instead of the raw brand colours. They flip correctly between light and dark:

- **Backgrounds:** `surface` for the page, `surface-raised` for cards, `tint` for soft highlighted areas, `deep` for big brand bands such as the hero or footer.
- **Text:** `ink` for headings and body, `ink-muted` for captions. Both pass 4.5:1 on every background above.
- **Action:** `accent` for links, buttons and focus rings, with `on-accent` for text on top of it.
- **Lines:** `line` for dividers.

Keep it mostly neutral. A typical page is about 70% surface, 20% ink and 10% teal. Teal works best when it's rare.

**Watch out:** `brand-teal` on `brand-ink` is only 2.6:1. That's fine in the logo but not for text, so use `brand-teal-light` on dark backgrounds.

## Typography

The logo is drawn, so there is no "logo font". **Outfit** (free, Google Fonts) is the suggested typeface. Its round, geometric shapes match the logo's monoline letters. If the jnot.net site already uses a different face, replace Outfit in `tokens.json` and keep the scale.

- One family, two weights: 400 for text and 600 for headings.
- Sentence case for headings. Use uppercase only for the small `label` style, with its extra letter spacing.
- Body text is 16px with roomy 26px line height. Keep lines to about 70 characters.
- Use the mono stack for code snippets, which suits a developer's portfolio.

## Shape and layout

- **Corners:** `radius-md` (10px) for buttons and cards, `radius-lg` (24px) for big panels. The rounded corners echo the bracket lines.
- **The bracket line** is the one graphic device. A thick teal line that turns a rounded 90° corner can frame a hero, underline a section or lead the eye to a call to action. Use one per view, two at most, and never alongside other decorative shapes.
- **Spacing:** a 4px base, mostly in steps of `space-2`, `space-4` and `space-6`. Leave generous room between sections (`space-24` on desktop).
- No drop shadows or gradients. Separate things with `line` hairlines, `tint` fields or space.

## Voice

Plain, direct and helpful, like explaining a fix to a client rather than pitching to them.

- **Do:** lead with the problem solved and the result ("Moved 400 products to Shopify with zero downtime"). Use short sentences. Say "I", not "we".
- **Don't:** use jargon without a reason, buzzwords ("synergy", "cutting-edge"), exclamation marks or emoji.
- Describe agency work by what was built and why. Don't name the client.

## Iconography

There's no icon set yet. If one is needed, choose a single-weight outline set with rounded caps and joins, such as Lucide, so it matches the logo's monoline stroke. Draw icons in `ink` or `accent` at 20-24px.
