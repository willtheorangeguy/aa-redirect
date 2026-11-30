# Google Books to Anna’s Archive

This browser extension adds a **Search Anna’s Archive** button to individual book detail and preview pages on `books.google.com` and `books.google.ca`. Clicking it searches for the book’s title in a new tab. The extension reads the title locally and opens Anna’s Archive only when you activate the link.

The main button uses `annas-archive.pk`. Choose **Other domains** to use `annas-archive.gd` or `annas-archive.gl`.

**Security retraction.** Remove v0.1.0 and discard its ZIPs. That release opens a destination this project now considers untrusted. Install v0.1.1 or later from [GitHub Releases](../../releases/latest).

## Install locally

Download your browser’s ZIP from [GitHub Releases](../../releases/latest), or clone this repository. Extract the ZIP and use the folder that contains `manifest.json`.

### Chrome and Edge

1. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the extension folder.
4. Open or refresh a Google Books detail or preview page.

### Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select `manifest.json`.
3. Open or refresh a Google Books detail or preview page.

Firefox unloads the temporary add-on when it restarts. Repeat the installation steps to use it again.

## Try it

Open *The Time Machine* in the [Google Books detail view](https://books.google.com/books/about/The_Time_Machine.html?id=Y0pAAQAAIAAJ) or the [preview](https://books.google.com/books?id=Y0pAAQAAIAAJ&printsec=frontcover). Choose **Search Anna’s Archive** to open the search results. If the site moves, the search endpoint is defined at the top of `content.js`.

## Develop and release

- Run `npm ci` and `npm test` with Node.js 22.
- Run `python scripts/build.py` with Python 3.12 to write the three browser ZIPs to `dist/`.
- To publish, update the version in `manifest.json`, commit it, and push a matching tag such as `v0.1.1`. GitHub Actions runs the tests, builds the ZIPs, and publishes the release with all three attached.
