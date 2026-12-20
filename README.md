# victor-asenjo.github.io

Personal portfolio: React + Vite, plain CSS, Motion for animation, Geist fonts (self-hosted).
Live at https://victor-asenjo.github.io

## Develop

```
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

- Copy and data: `src/content.js` (apps, platform, experience, skills). Add an app there and it shows up in the grid, the command palette and the skill explorer.
- App images live in `public/apps/<slug>/` (icon, optional feature graphic, screenshots as WebP).
- The hero uses one orientation-specific WebP (1920×1080 landscape or 1080×2000 portrait) and a 144px avatar. Keep the preload queries in `index.html` aligned with `Hero.jsx`. App card artwork loads within 600px of the viewport; opening a dialog loads its full screenshot gallery.
- Interactions: command palette (Ctrl/Cmd+K), project navigation, app filter and detail dialog, skill explorer, expandable career timeline, light/dark theme. Set `featured: true` on an app with two screenshots to include it in Selected work.

## CV

The CV is LaTeX: edit `cv/cv.tex` (style in `cv/resume.cls`). To rebuild it locally run `npm run cv`, which compiles with `pdflatex` (or Docker if it is not installed) and copies the PDF to `public/VictorAsenjoCarvajalCV.pdf`. CI rebuilds it from the source on every deploy, so the site's "Download CV" button never goes stale.

## Scroll choreography

The sky follows the Barcelona clock, not the visitor's location. `src/sky.js` estimates solar elevation for dawn, day, dusk and night. The moon follows a decorative arc. Seasonal colors change in March, June, September and December independently of the light/dark theme. Run `node --test test/sky.test.js` to check the transitions.

The responsive landscape uses Motion's `useScroll` for subtle parallax. The introduction and selected projects stay in normal document flow. Reduced motion disables parallax and the platform screenshot stack, which also switches to a static layout on narrow screens.

## CI/CD

`.github/workflows/deploy.yml` builds on every push and pull request and deploys `main` to the `gh-pages` branch.

The runner is chosen by the repository variable `CI_RUNNER`:

| CI_RUNNER | Runs on |
| --- | --- |
| unset | GitHub-hosted `ubuntu-latest` (uses Actions minutes) |
| `["self-hosted","portfolio"]` | the home laptop runner (free) |

```
scripts/register-runner.sh   # once: registers a runner for this repo on the laptop over SSH
scripts/ci-runner.sh status  # current choice + is the laptop reachable
scripts/ci-runner.sh on      # checks the laptop over SSH, then routes CI to it
scripts/ci-runner.sh off     # back to GitHub-hosted runners
```

When the laptop is off, run `ci-runner.sh off` before pushing. A job queued for an offline self-hosted runner waits instead of falling back.
