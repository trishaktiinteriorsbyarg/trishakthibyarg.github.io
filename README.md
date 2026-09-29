# TriShakti by ARG

Website for TriShakti by ARG, an interior design and execution studio in Hyderabad. Built with Astro 7, Tailwind 4 and TypeScript, deployed to GitHub Pages at www.trishakthibyarg.com.

## Run it

Node 22.12 or newer.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:4321 and shows draft projects. `npm run build` writes the production site to `dist/` without them.

## Add or edit a project

Each project is a folder in `src/content/projects/<slug>/` with an `index.md`. The frontmatter holds the facts and media, and the markdown body is the brief. The schema lives in `src/content.config.ts`.

- `draft: true` keeps a project out of production. It still renders in `npm run dev`, and in `npm run build:drafts` for a review build.
- Place, year, area and duration are optional. A draft preview shows each missing one as `[to confirm]`. A published project leaves that row out.
- `room` groups gallery photos into chapters on the project page. `highlight: true` picks the two stills shown beside the project on the home page.
- `films` lists video loops by name. Each name needs `public/video/<name>.mp4` and `.webm`, plus a poster image.
- `materialRefs` links the project to groups on the Materials page.

## Media

Client originals go in `Archive/`, which git ignores. `scripts/media.config.mjs` lists every still and loop the site uses: source file, timestamp, crop and treatment. To rebuild them:

```bash
npm run media
```

`npm run media stills`, `npm run media loops` or `npm run media <name>` rebuild a subset. You need ffmpeg with libx264 and libvpx-vp9.

Two notes on the sources. The Instagram reels carry a logo badge in a top corner, so their crops start below it. The WhatsApp clips sent at 19.22.57 to 19.23.01 were filmed on a phone and stored sideways, so they need `transpose: true`.

Phone photos lean because the camera tilts. `scripts/straighten.py` finds the near-vertical edges in each photo, corrects them to true verticals, and fills in small stray objects such as a carton on the floor from the wall around them. It writes the results to `Archive/Straightened/`, and `media.config.mjs` reads the stills from there. It needs Python with OpenCV, in a virtual environment:

```bash
python3 -m venv .venv
.venv/bin/pip install opencv-python-headless numpy
.venv/bin/python scripts/straighten.py
npm run media stills
```

To add a photo, add a job to the list at the top of `straighten.py`. Run it before `npm run media`.

## Before launch

```bash
npm run build
npm run check:launch
```

The launch check lists every bracketed placeholder still visible on a built page, such as `[Grade]` or `[to confirm]`, and fails until none are left. The list is also the set of facts the studio still has to supply.

## Configuration

Copy `.env.example` to `.env` and set `PUBLIC_WEB3FORMS_KEY` so the contact form can send. The GitHub Actions workflow reads the same key from a repository secret of that name.

Business details (phone, email, WhatsApp, Instagram, address) all live in `src/data/site.ts`. The rest of the site reads them from there.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. `public/CNAME` sets the domain.
