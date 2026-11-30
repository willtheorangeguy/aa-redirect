# Getting started

Use desktop Chrome, Edge, or Firefox and a GitHub account with access to the repository. The example uses Chrome.

## Install

Download the Chrome ZIP for v0.1.1 or later and extract it to a folder you can keep. [GitHub Releases](https://github.com/willtheorangeguy/aa-redirect/releases/latest)

1. Open `chrome://extensions` and enable **Developer mode**.
2. Select **Load unpacked** and pick the extracted folder that contains `manifest.json`.
3. Check that **Google Books to Anna’s Archive** appears and is enabled.

See [installation](installation.md) for Edge and Firefox.

## First search

1. Open the [Google Books detail page for *The Time Machine*](https://books.google.com/books/about/The_Time_Machine.html?id=Y0pAAQAAIAAJ).
2. Look beside the title for **Search Anna’s Archive**.
3. Activate the button. A new tab opens on `annas-archive.pk` with `The Time Machine` as the query. When the site accepts the request, its results page shows that title in the search field.

To run the same search on `annas-archive.gd` or `annas-archive.gl`, open **Other domains** and choose the domain. See [troubleshooting](troubleshooting.md) if you reach an access check or an HTTP 403 page.
