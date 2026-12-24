# victor-asenjo.github.io

My portfolio: [Astro](https://astro.build), plain CSS and almost no JavaScript. Live at https://victor-asenjo.github.io

Each project is one folder. From that folder the build makes its page, its card on `/work/`, its place in the filters, its share image, its structured data for Google and its line in the sitemap.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm test         # checks dist/: titles, descriptions, links, images, sitemap, structured data
```

## Add a project

1. Create `src/content/projects/<slug>/`. The folder name becomes the address: `/work/<slug>/`. Keep it once published, because Google and other sites link to it.
2. Put the images in it. They are found by name, so nothing lists them:
   - `icon.webp` or `icon.png`: square, 192 px or more. Required.
   - `cover.webp`: wide artwork, about 1024x500. Optional.
   - `shot-1.webp`, `shot-2.webp`...: screenshots, in order. Optional. A project needs a cover or a screenshot.
3. Write `index.md`:

```
---
name: Glutiscan
kind: app                 # app, game, web, platform or desktop (src/data/kinds.js)
tagline: Scan a barcode or a label and understand the gluten verdict.
description: 80 to 160 characters. This is the text Google shows under the title.
order: 1                  # position in the lists
featured: true            # optional: a large panel on the home page
tone: "#1c7a4f"           # the colour of its sky; take it from the icon
runsOn: [Android]
stack: [Flutter, Dart]    # reuse existing names, they are the filter on /work/
ads: true                 # optional
links:                    # at least one of play, app, site, download, repo
  play: https://play.google.com/store/apps/details?id=...
---

The page text, in Markdown. Start with what it does for the person who uses it.
```

4. Run `npm run build && npm test`. A missing or mistyped field stops the build and names the file.

To update a project, edit its `index.md` or replace an image. To remove one, delete its folder.

## Change anything else

| Change | File |
| --- | --- |
| Job, experience, education, certifications, contact links | `src/data/profile.js`, and `cv/cv.tex` with it |
| Home page sections | `src/pages/index.astro` |
| Work page and its filters | `src/pages/work/index.astro` |
| Layout of every project page | `src/pages/work/[slug].astro` |
| Colours, type, spacing | `src/styles/site.css`, after reading [docs/DESIGN.md](./docs/DESIGN.md) |
| Page head and structured data | `src/layouts/Base.astro`, `src/lib/schema.js` |
| Share image of the home page | `scripts/og.html`, then `public/og.jpg` |

## CV

The CV is LaTeX: edit `cv/cv.tex` (style in `cv/resume.cls`). To rebuild it locally run `npm run cv`, which compiles with `pdflatex` (or Docker if it is not installed) and copies the PDF to `public/VictorAsenjoCarvajalCV.pdf`. CI rebuilds it from the source on every deploy, so the site's "Download CV" button never goes stale.

## Publishing

Use the personal checkout on `local-ms` (`~/code/victor-asenjo.github.io`) for GitHub operations. Check `git status -sb`, `git worktree list`, `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT` before editing. Verify the personal account and repository, not a work identity. Do not add co-author or contributor trailers.

1. Start from an up-to-date `main` (`git pull --ff-only`) and use a short-lived branch. Preserve unrelated work.
2. For site changes run `npm run build`, `npm test` and `npm run preview`. Run the [design checks](./docs/DESIGN.md#before-publishing). Check `git diff --cached --check` before committing.
3. Merge the reviewed branch into `main` and push `main` from `local-ms`. Verify the Actions run and check the live page references the new assets for site changes. Never merge the generated `gh-pages` branch into `main` or publish from an old local copy.
4. Remove only the merged task branch and its temporary worktrees. Verify `git status -sb` is clean, `git rev-parse HEAD` matches `git ls-remote origin refs/heads/main`, and `git worktree list` has no leftover task checkout.

## CI/CD

[The workflow](./.github/workflows/deploy.yml) builds on pushes to `main`, pull requests and manual runs. It runs `npm test` before publishing, so a broken link or a missing description never goes live. Pull requests build only. Use `main` for manual deployments. The deployment replaces the history of the generated `gh-pages` branch, so a local copy can show divergence even when `main` is clean.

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
