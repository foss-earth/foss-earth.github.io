# FOSS Earth landing page

The site at https://foss-earth.github.io/: a landing page at `/` and the Earth
app at `/app/`. The app itself is developed in
[foss-earth/app](https://github.com/foss-earth/app); this repository only copies
its build into the site.

[Open GMOC ocean currents](https://foss-earth.github.io/GMOC/) launches the
globe at the global ocean view with the GMOC tab selected and playback on.
The shortcut preserves query settings and fragments. Both full and
landing-only deploys include it.

## Build and preview

With [app](https://github.com/foss-earth/app) checked out next to this
repository (see its README):

```sh
cd ~/gh/foss-earth/app && npm run build
cd ../foss-earth.github.io && npm run build
npm run preview
```

`build` puts the site in `dist/`: `index.html` and `landing.css`, the app's
`dist/` under `app/`, and `foss-earth-sw.js`. `preview` serves `dist/` at
http://127.0.0.1:4174/.

The app used to be served at the root, so two things keep old visitors working:

- Old links to the app carry its state in the query or hash, so the landing page
  sends any URL with a query or hash to `/app/` with them.
- The app kept its files on visitors' devices with a service worker at
  `/foss-earth-sw.js`. The file at that address now deletes those files and
  unregisters the worker; the app's current worker lives under `/app/`.

## Deploy

```sh
cd ~/gh/foss-earth/foss-earth.github.io && npm run deploy
```

records what the app is built from, builds the app and this site, and
publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves. That
branch also holds pages that aren't built here, `/eac-prototype/` and
`/examples/`; deploying keeps them and replaces everything else. The same
steps are written in
[foss-earth/docs](https://github.com/foss-earth/docs/blob/main/docs/deploying.md)
so the other repositories can find them. Pushing `main` does not run this.

Public deploys check the app and its linked packages for uncommitted changes
and unpublished commits before recording the build and again after building.
Use clean checkouts of the public sources to publish. Local builds and
`npm run deploy -- --dry-run` can still preview work in progress.

## Project policies

- [Code of conduct](https://github.com/foss-earth/.github/blob/main/CODE_OF_CONDUCT.md)
- [Contributing](https://github.com/foss-earth/.github/blob/main/CONTRIBUTING.md)
- [g-licence v1.0](LICENSE) (free ≤ US$1,000/month with share-alike & network source sharing; [Commercial License](COMMERCIAL_LICENSE.md) required above US$1,000/month or for closed-source use)
- [Security](https://github.com/foss-earth/.github/blob/main/SECURITY.md)

Preserve [NOTICE](NOTICE), [commercial licensing](COMMERCIAL_LICENSE.md) and
asset-specific rights. The project license does not relicense external imagery,
data or inherited assets.
