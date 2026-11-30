# Development

Use Node.js 22 for tests and Python 3.12 for packaging and documentation. Run the commands below from the repository root.

## Test

```sh
npm ci
npm test
```

The tests exercise the content script in a simulated document. They cover page eligibility, title extraction, percent-encoding, all three search domains, and updates when the page layout changes. For a live check, load a ZIP using the [installation guide](installation.md).

## Build and release

```sh
python scripts/build.py
```

The script writes Chrome, Edge, and Firefox archives to `dist/`. Each ZIP includes `manifest.json`, `content.js`, and `content.css` at its root. The Firefox ZIP also retains the Gecko-specific manifest settings.

To release, update the version in `manifest.json`, commit it, and push the matching `vMAJOR.MINOR.PATCH` tag. The release workflow checks the tag against the manifest, runs the tests, and publishes the release with all three ZIPs attached.

## Build or preview the documentation

Keep the [shared MkDocs repository](https://github.com/willtheorangeguy/mkdocs) next to this checkout. Run the shared script from the `aa-redirect` directory. It stages the shared theme and configuration before building or serving.

### PowerShell

```powershell
..\mkdocs\scripts\docs-serve.ps1 -Build
..\mkdocs\scripts\docs-serve.ps1
```

### Bash

```bash
bash ../mkdocs/scripts/docs-serve.sh --build
bash ../mkdocs/scripts/docs-serve.sh
```

The strict build writes to `site/`. Open the address printed by the preview script to browse it locally. GitHub Actions builds and deploys the documentation to GitHub Pages when documentation changes land on `master`. [Published documentation](https://williamvdg.me/aa-redirect/)
