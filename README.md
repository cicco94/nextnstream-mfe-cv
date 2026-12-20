# nextnstream-mfe-cv

**CV** micro-frontend of [NextNStream](https://nextnstream.web.app/cv): the CV of Andrea Ciccotta, as a web page
that can be **tailored on the fly and downloaded as PDF**.

Every application is different: a recruiter wants the backend experience first, a startup asks about the
frontend, a bank looks for Java and Kafka. Instead of keeping ten versions of a Word file, the CV lives here
once (`src/app/cv.ts`) and is adjusted in the browser for each company, in a minute, before downloading it.

It is a **remote** built with Angular 22 and Native Federation v4. It lives in its own repository and is
built, tested and deployed **on its own**: the NextNStream shell discovers it at runtime through the
[registry](https://github.com/cicco94/nextnstream-registry), so releasing this project never requires
rebuilding or redeploying the shell or the other micro-frontends.

| | |
|---|---|
| Inside the platform | https://nextnstream.web.app/cv |
| Standalone (dev/debug only, not indexed) | https://nextnstream-mfe-cv.web.app |
| What the shell loads | https://nextnstream-mfe-cv.web.app/remoteEntry.json |
| Local dev server | http://localhost:4204 |

## What the page does

| Feature | How |
|---|---|
| **All the CV in one data file** | `src/app/cv.ts`: every section is an array (experience, education, languages, hobbies...). Add, remove or reorder entries and the page follows |
| **Edit on the fly** | "✏️ Edit" makes every text editable in place (`cvEdit` directive, `contenteditable="plaintext-only"`) |
| **Add and remove items** | in edit mode: × on every technology tag and contact, "+ Add" and "+ Add contact" to create new ones |
| **Reset** | "↺ Reset changes" rebuilds the page from `cv.ts` |
| **Download PDF** | prints a copy of the page with the browser's engine (same fonts, colors and flags): choose "Save as PDF". No header/footer with date and URL |
| **Dynamic file name** | `Ciccotta_Andrea_CV_<year>_<month>`, computed when you click (e.g. `Ciccotta_Andrea_CV_2026_December`) |
| **Dynamic age** | computed from `DATA_NASCITA` in `cv.ts`, the birthday counts only once it has passed |
| **Flags** | drawn in SVG (`flag.component.ts`): sharp, printed in the PDF, and they work on Windows, where emoji flags show up as two letters |
| **Responsive** | on phones the photo comes first, tables stack, nothing scrolls sideways |

Changes made in the browser are **not saved**: they are meant for one application. A reload brings back the CV
of `cv.ts`; permanent changes go in `cv.ts`.

### Tailoring the CV for an application

1. Open https://nextnstream.web.app/cv and click **✏️ Edit**.
2. Change the title, the summary, the bullet points; remove the technologies that don't matter for this
   company, add the ones they ask for; adjust the contacts.
3. Click **⬇ Download PDF** → in the print window choose **Save as PDF**. The file is already named
   `Ciccotta_Andrea_CV_<year>_<month>.pdf`.

If date and URL still appear at the top and bottom of the PDF (browsers other than Chrome/Edge), untick
"Headers and footers" in the print window.

### Changing the CV for good: `src/app/cv.ts`

```ts
export const DATA_NASCITA = new Date(1994, 0, 17);   // months start from 0: 0 = January

export const CV: Cv = {
  nome: 'Ciccotta Andrea',
  titolo: ['Software architect', 'Full-stack developer'],   // one line each, never split
  contatti: [{ etichetta: 'Email', valore: '...', href: 'mailto:...' }, ...],
  esperienze: [{ ruolo: '...', periodo: '2020 – 2026', luogo: { testo: 'Gibraltar', paesi: ['GI', 'ES'] },
                 descrizione: '...', tecnologie: ['Java', 'Kafka', ...] }, ...],
  formazione: [{ ente: 'University of Catania', ..., paesi: ['IT'],
                 simbolo: { emoji: '🐘', significato: 'Elephant, symbol of Catania' } }, ...],
  lingue: [{ lingua: 'Italian', livello: 'Native', paese: 'IT' }, ...],
  hobby: [{ categoria: 'Sport', simbolo: { emoji: '🥋', significato: 'Martial arts' }, paesi: [], voci: [...] }, ...],
  ...
};
```

To use a new flag: add its code to `Paese` in `cv.ts` and its drawing to `flag.component.ts`. The photo is
`public/photo.jpg`.

## How it fits in NextNStream

```
nextnstream-shell ──reads──▶ nextnstream-registry (registry.json)
        │                         "cv" → https://nextnstream-mfe-cv.web.app/remoteEntry.json
        └──loads at runtime──▶ nextnstream-mfe-cv  (this repository)
```

- `federation.config.mjs` → `name: 'cv'` and `exposes: { './routes': './src/app/cv.routes.ts' }`.
- `src/app/cv.routes.ts` → `CV_ROUTES`, the **public contract** with the shell: the shell mounts these routes
  under `/cv`. Keep the export name stable (it is written in the registry as `exportName`).
- Angular, rxjs and the other libraries are **shared singletons** with the shell: keep the same major
  versions as the other NextNStream repositories (today: Angular ~22.3, see `package.json`).

## Requirements

- Node.js 24 LTS (or ^22.22.3)
- Access to GitHub Packages for the shared design library `@cicco94/nextnstream-ui`, once per computer:
  see [Installing from GitHub Packages](https://github.com/cicco94/nextnstream-ui#installing-from-github-packages)
- Firebase CLI, only to deploy: `npm install -g firebase-tools` then `firebase login`

## First time

```bash
npm install
```

## Shared design

Colours, fonts, cards, labels, buttons and grids come from the shared library
[`@cicco94/nextnstream-ui`](https://github.com/cicco94/nextnstream-ui) (a normal npm dependency, with its own version):

- `angular.json` loads `node_modules/@cicco94/nextnstream-ui/styles/base.css` (design tokens + base page styles)
- the CV page itself keeps its own styles (`cv.styles.ts`, with `--cv-...` variables): they are also printed into the
  PDF, which is generated in a separate document where the shell's styles don't exist
- Native Federation shares the library: inside the shell it is downloaded once for all the micro-frontends

To move to a new version: `npm install @cicco94/nextnstream-ui@latest`, then test, PR and deploy as usual.

## Daily work

```bash
npm start        # standalone dev server on http://localhost:4204
npm test         # unit tests (Vitest + jsdom)
npm run build    # production build in dist/cv/browser (with remoteEntry.json)
```

### See it inside the shell while you develop

1. Start this project: `npm start` (port 4204).
2. In the `nextnstream-shell` repository, `public/registry.local.json` already points to
   `http://localhost:<port>/remoteEntry.json` for every micro-frontend.
3. Start the shell (`npm start` there) and open http://localhost:4200/cv.

To start the shell and every micro-frontend at once (one window each), see
[Run the whole platform locally](https://github.com/cicco94/nextnstream-shell#run-the-whole-platform-locally)
in the shell's README; to try an unpublished version of the design library, see the section right after it.

## Deploy (Firebase Hosting)

The build is a set of static files, served by Firebase Hosting site **`nextnstream-mfe-cv`**
(project `score-manager-516407`): no Docker, no Cloud Run, no cold start.

One time only:

```bash
firebase login
firebase hosting:sites:create nextnstream-mfe-cv --project score-manager-516407
```

Every release, from PowerShell:

```powershell
.\deploy.ps1              # tests, build, checks, deploy, then checks the live site
.\deploy.ps1 -SkipTests   # same, without the unit tests
```

`deploy.ps1` deploys **your local code** (committed or not) and stops at the first problem:

1. checks that Node, npm, the Firebase CLI and curl are installed;
2. creates the Firebase Hosting site the first time (so the `hosting:sites:create` step above is optional);
3. `npm ci` if `node_modules` is missing, `npm test`, `npm run build`;
4. checks the build: `remoteEntry.json` exists, declares the right `name` and exposes `./routes`;
5. `firebase deploy --only hosting`;
6. checks the live site: `remoteEntry.json` answers 200 with `Access-Control-Allow-Origin: *`,
   `Cache-Control: no-cache` and `X-Robots-Tag: noindex`, and it is **the file just built**;
7. warns if the live registry doesn't point to this micro-frontend yet.

Without PowerShell (macOS, Linux, CI) the short version is:

```bash
npm run deploy   # = ng build + firebase deploy --only hosting, without the checks
```

The URL `https://nextnstream-mfe-cv.web.app/remoteEntry.json` never changes, so the registry doesn't need to be touched: the shell picks up the
new version at the next page load (`remoteEntry.json` is served with `Cache-Control: no-cache`, the hashed
bundles are cached forever).

`firebase.json` also adds:

- `Access-Control-Allow-Origin: *` → the shell (another origin) can download the files;
- `X-Robots-Tag: noindex` → Google indexes the page inside the shell, not this technical copy.

### Releasing a new version without risk (optional)

```bash
npm run build
firebase hosting:channel:deploy preview --expires 7d   # → https://nextnstream-mfe-cv--preview-xxxx.web.app
```

Point a local registry (or a branch of the registry) to the preview `remoteEntry.json` to try it inside
the shell, then `npm run deploy` when it's fine. To roll back: Firebase console → Hosting →
`nextnstream-mfe-cv` → release history → *Rollback*.

## Continuous integration

`.github/workflows/tests.yml` runs `npm ci`, `npm test` and `npm run build` on every push and pull request.

## Project structure

```
nextnstream-mfe-cv/
├── federation.config.mjs      Native Federation: name + what is exposed to the shell
├── deploy.ps1                 test + build + deploy + live checks (PowerShell)
├── firebase.json / .firebaserc   Firebase Hosting site nextnstream-mfe-cv
├── public/                    static files copied as they are
└── src/
    ├── main.ts                initFederation, then bootstrap (standalone mode)
    ├── bootstrap.ts / app/app.*   used ONLY in standalone mode
    └── app/
        ├── cv.routes.ts       the routes exposed to the shell (CV_ROUTES)
        ├── cv.ts              ALL the content of the CV (edit here)
        ├── cv.component.*     the page: edit mode, add/remove items, reset, download
        ├── editable.directive.ts   cvEdit: makes a text editable while edit mode is on
        ├── flag.component.ts  the SVG flags
        ├── cv-export.ts       PDF export (prints a copy of the page in a hidden iframe)
        ├── cv.styles.ts       CSS shared by the page and the PDF (+ print-only rules)
        └── cv-date.ts         age and PDF file name, computed from today
```
