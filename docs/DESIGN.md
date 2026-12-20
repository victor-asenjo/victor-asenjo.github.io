# Portfolio design and maintenance

The first screen should tell visitors who Víctor is, what he does, and how to see his work or get his CV. The Barcelona landscape gives the page its identity. Keep the rest quiet enough that the projects, not the interface, draw attention.

## Design principles

- **Hierarchy before decoration.** Use generous whitespace, one clear heading per section and real project screenshots. Keep the introduction and selected work in normal scroll flow. Avoid loading curtains, scroll traps and decorative badges.
- **Use the existing tokens.** [styles.css](../src/styles.css) defines both themes. Use Geist for text and Geist Mono for small details such as the clock. Use neutral ink for actions, subtle borders, 20px surfaces and pill controls. Leave strong color to the landscape, app artwork and studio identity.
- **Keep the layout flexible.** Use `.wrap`, `--gutter` and `--nav-h` rather than fixed page widths or offsets. Let text wrap. At narrow widths, keep the palette, theme control and contact link available even when the section links disappear.
- **Motion should explain a change.** Reuse [the reveal helpers](../src/ui/util.jsx). Respect reduced motion and keep content accessible without parallax or pinned scrolling. Preserve keyboard focus, visible focus rings, Escape to dismiss dialogs and readable contrast in both themes.
- **Keep copy concrete.** Write in the first person. Explain who a project helps and what it does. Verify claims, links and availability before publishing.

## Where to edit

| Change | Files and dependencies |
| --- | --- |
| Projects, roles, skills, contact links | [content.js](../src/content.js). Match skill names exactly to project stacks and role tags. For a featured app supply at least two screenshots. Check the six-column `SPAN` layout in [Apps.jsx](../src/ui/Apps.jsx) when changing the app order. |
| Sections and navigation | [App.jsx](../src/App.jsx), [Nav.jsx](../src/ui/Nav.jsx), [Palette.jsx](../src/ui/Palette.jsx) and [Showcase.jsx](../src/ui/Showcase.jsx). Keep section IDs stable so existing links work. |
| Identity or job changes | Check [Hero.jsx](../src/ui/Hero.jsx), [Career.jsx](../src/ui/Career.jsx), [contact](../src/ui/Contact.jsx), [page metadata and structured data](../index.html) and [CV source](../cv/cv.tex) together. |
| Sky and clock | [sky.js](../src/sky.js) estimates solar elevation at Barcelona. The clock uses Europe/Madrid. Keep seasonal colors and time of day independent of the theme switch. Avoid reading browser state or the current time during prerendering. |

## Regression checks before publishing

1. Follow the [build and release steps](../README.md#publishing). Test the production preview, not just the dev server: the page is prerendered, then hydrated.
2. Check phone (375px), tablet (820x1180 and rotated) and desktop (1440px) in WebKit and Chromium. Look for horizontal overflow, hidden controls, anchors obscured by the fixed header and text overlapping the sun or moon.
3. Inspect **App library** at the end of its reveal. Tight tracking lets the last `p` and `y` extend past their boxes. Keep the `.rw` inline padding and matching negative margins. If in doubt, compare with `overflow: visible` temporarily applied after the animation; the letters should look identical.
4. Test light, dark and reduced-motion settings. Check the night header contrast and the mobile sky placement. Try keyboard search, app filters, gallery opening and dismissal, skill selection and the CV link.
5. With a cold cache, check that only one horizon image downloads initially. The tablet baseline is about 200 KB of **images**, not the whole page. Keep full galleries out of the initial load. Scroll through every section and rotate the tablet; check for blank cards, image errors and layout shifts.

The [historical Linear reference](./LINEAR-REFERENCE.md) is not a source of current tokens or component rules.
