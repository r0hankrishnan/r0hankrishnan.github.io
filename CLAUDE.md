# CLAUDE.md

This repo is a personal portfolio site. GitHub Pages deploys it directly from `main`. **All changes that you merge to `main` go live.**

## Stack and structure

- The site is one bare-bones page: `index.html`, with a few lines of CSS in its `<style>` tag, and `script.js`. There is **no build step**. Do not add npm, bundlers or frameworks to the repo.
- **Keep the site bare.** Do not add design, effects, animation or sound unless the user asks for them.
- Content is in `data/*.js` as plain globals (`siteData`, `projectsData`, `postsData`). The page loads these files before `script.js`, and `script.js` puts the content on the page. Keep content in `data/` and rendering logic in `script.js`. README.md gives the fields.
- `archive/` holds the old noodles page and the old game. No page links to them. Do not link to them or change them unless the user asks.

## Guardrails

- **Do not change, replace or delete files in `assets/`** (the résumé PDF and the images) unless the user agrees first. You can add a new asset that the user gives you.
- **Do not rewrite the user's site copy** (bio, project descriptions, Now values, labels) unless the user asks. If you find a typo, tell the user first. Then fix it.
- **Accessibility is necessary.** Use semantic HTML, meaningful `alt` text and sufficient contrast. Make sure that all links work with a keyboard.

## How to work

- **Small changes** (content edits, small CSS changes, bug fixes): do them.
- **Big changes** (new pages or sections, layout or visual redesigns, refactors across files): write a short plan. Wait for approval before you start.
- Tell the user briefly *why* you made each change. The user wants to learn.
- Keep the code simple and easy to maintain.
- Do not use decorative symbols such as ↗ and ✓ in the UI. The user thinks that they look AI-generated.
- **Repo writing:** write all text that other people can read in the repo (docs, code comments, commit messages, PR descriptions) about 80% of the way to ASD-STE100 Simplified Technical English:
  - Use short sentences: about 20 words for instructions and 25 words for descriptions.
  - Use the active voice. Write instructions as commands, with one instruction in each sentence.
  - Use simple, common words. Use one term for one thing.
  - Do not use idioms or decorative phrases.
  - This rule does not apply to the copy on the website.

## Verification (do this before you give the work back)

Use headless Playwright. Chromium is already installed. Install Playwright in the session scratchpad, **not** in the repo (`npm init -y && npm i playwright@1` there).

1. Load each page from disk with a `file://` URL. The site does not need a server. Do not leave a server running for the user.
2. Functional check: the check fails if there is a `pageerror` or a console error. Make sure that the lists from `data/` show on the page.
3. Visual check: take full-page screenshots at desktop (1280px) and mobile (390px) widths. Then examine them.
4. For visual changes, take **before** screenshots on `main` and **after** screenshots on the branch.

## Git and PRs

- Do not commit to `main`. Make a feature branch and commit the changes there.
- **Do not push and do not open PRs.** The user pushes and opens PRs.
- Save the before and after screenshots to `screenshots/<branch-name>/`. Git ignores this folder, so do not commit it.
- Save a PR description to `screenshots/<branch-name>/PR.md`. Write it so that the user can paste it directly. Include what changed, why, how you verified it, and which screenshots to attach.
