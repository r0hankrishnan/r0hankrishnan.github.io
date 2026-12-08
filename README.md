# r0hankrishnan.github.io

This repo is my personal portfolio website. GitHub Pages serves it from the `main` branch.

## Files

| Path | Contents |
|---|---|
| `index.html` | The page, with a few lines of CSS |
| `script.js` | Puts the content from `data/` on the page |
| `data/` | The site content |
| `assets/` | Images and the résumé |
| `case-studies/` | One static write-up page for each project, with its images |
| `archive/` | The old noodles page and the old game. No page links to them. |

To see the site, open `index.html` in a browser. It does not need a server.

## Edit the content

### `data/site.js`

This file holds the email address, the résumé link, the copyright year and the "Now" list.

### `data/projects.js`

This file holds the "My Work" list. To add, change or remove a project, edit an object in the array.

Each project must have these fields: `title`, `demoUrl`, `codeUrl` and `desc`.

These fields are optional:

- `status`: a short note under the title, for example `"In progress"`.
- `demoLabel`: text for the demo link in place of "Try the demo", for example `"PyPI"`.
- `install`: a command to show on its own line under the description, for example `"pip install datashelf"`.
- `caseStudyUrl`: a link to a write-up page on this site, for example `"./case-studies/parts-explorer/"`. The project then shows a "Read more" link.

### `case-studies/`

Each write-up is one static page in its own folder, for example `case-studies/parts-explorer/index.html`. The images for the page are in the `images/` folder next to it. The Frame Finder, Flight Delay Predictor and DataShelf pages use the same styles. To add a write-up, copy one of these pages and change the text. The write-ups are not in `/<project-name>/` because GitHub Pages serves the project sites at those paths.

### `data/posts.js`

This file holds the Writing list. When you publish a post, add an object with these fields:

- `title`
- `date`, in the format `YYYY-MM-DD`
- `source`, for example `"Medium"`
- `url`

The order is not important. The page sorts the posts with the newest first.
