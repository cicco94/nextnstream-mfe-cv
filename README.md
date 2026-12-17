# nextnstream-mfe-cv

**CV** micro-frontend of [NextNStream](https://nextnstream.web.app/cv): the CV of Andrea Ciccotta (experience, skills, languages with flags), with a "Download PDF" button.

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
- Firebase CLI, only to deploy: `npm install -g firebase-tools` then `firebase login`

## First time

```bash
npm install
```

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
    └── app/cv.routes.ts   the routes exposed to the shell (CV_ROUTES)
```
