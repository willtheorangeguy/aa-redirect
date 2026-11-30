# Architecture

The Manifest V3 (MV3) extension runs a content script on supported Google Books pages. It reads the title locally and builds ordinary links. Anna’s Archive receives the title query when the reader opens one of those links.

```mermaid
flowchart LR
    Books["Google Books volume page"] --> Script["Content script reads title"]
    Script --> Links["Search button and domain choices"]
    Links -->|User activation| Archive["Anna’s Archive search in a new tab"]
```

## Components

| File | Responsibility |
| --- | --- |
| `manifest.json` | Declares the Google Books URL match patterns and loads the content script and stylesheet. |
| `content.js` | Checks for a book URL and volume ID, finds the title, and builds the three search links. |
| `content.css` | Styles the inline controls and the fixed-position fallback. |
| `scripts/build.py` | Reads the extension version and assets from the manifest and writes one ZIP per browser. |

## Data flow

1. The script checks for a volume ID on `/books` or a path under `/books/about/`.
2. It prefers the `og:title` metadata and falls back to the recognized detail or preview heading. Pages without a usable title stay button-free.
3. It percent-encodes the title as `q` on the `/search` path for `annas-archive.pk`, `annas-archive.gd`, and `annas-archive.gl`. Page updates can refresh or move the controls.
4. Each link opens in a separate tab with the referring page URL suppressed.
