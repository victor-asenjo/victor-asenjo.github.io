# Design

The first screen says who Víctor is, what he does, and how to see his work or his CV. The rest of the site is there to show the projects.

## The idea

- **One landscape, many skies.** The home page opens on the live Barcelona sky. Every project page has the same mountains under a sky in the project's own colour (`tone`), and every page ends on them at night. This is the one bold element. Keep everything around it quiet.
- **Projects bring their own artwork.** Real screens, real icons. No stock images, badges or decorative shapes.
- **One typeface**, Geist. Hierarchy comes from size and spacing. No capital-letter labels above headings, no monospace details.
- **Motion answers the visitor.** A project's panel grows into its page (view transitions), filters rearrange, screens lift on hover. Nothing fades in on scroll, so the text is always there for people, for Google and without JavaScript. Reduced motion turns all of it off.
- **Copy is concrete and in the first person.** Say who a project helps and what it does, then how it is built. Check every number before publishing.

## How it works

- **Themes.** Colours are `light-dark()` pairs in `src/styles/site.css`. The site follows the system; the header button overrides it. A section that is always dark sets `color-scheme: dark` and every colour inside it follows.
- **Project sky.** The `.sky` class mixes `--tone` with the night colour and multiplies the grey ridges on top. White text stays readable on any tone because the top is always mixed with night.
- **Barcelona sky.** `src/lib/sky.js` estimates the sun's height over Barcelona, whatever the visitor's time zone, and the script in `Hero.astro` applies it. The season changes the colours in March, June, September and December.
- **The farm.** The goose, the chick and the duck on `/work/` come from my apps. Their code loads when the page is idle. Keep the `app-icon`, `filters` and `farm-world` classes, because the animals use them to find their way.
- **Old addresses.** The site used to be one page. The script at the end of `src/pages/index.astro` sends its old section links (`/#platform`, `/#web`...) to where that content lives now.

## Before publishing

1. `npm run build && npm test`, then `npm run preview`.
2. Look at the home page, `/work/` and one project page at 375, 820 and 1440 px, in light and dark. Look for sideways scrolling, text over the sun and text that is hard to read on a new `tone`.
3. Use the keyboard: skip link, menu, filters, gallery, theme button. The focus ring must always be visible.
4. With reduced motion on, nothing should move by itself.

[LINEAR-REFERENCE.md](./LINEAR-REFERENCE.md) is historical and describes nothing on the current site.
